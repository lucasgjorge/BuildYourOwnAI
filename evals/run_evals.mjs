import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const apiRoot = path.join(repoRoot, 'src', 'BuildYourOwnAI.Api');

function readApiFile(relativePath) {
  return fs.readFileSync(path.join(apiRoot, relativePath), 'utf8');
}

const askPipeline = readApiFile('Common/AskPipeline.cs');
const gapRecorder = readApiFile('Common/GapRecorder.cs');
const routeAsk = readApiFile('Features/Routing/RouteAsk.cs');
const createStudy = readApiFile('Features/Study/CreateStudySession.cs');
const dbContext = readApiFile('Infrastructure/Data/AppDbContext.cs');
const problems = readApiFile('Common/Problems.cs');

const checks = {
  rag_prompt_and_topk: () =>
    askPipeline.includes('private const int TopK = 5;') &&
    askPipeline.includes('Cite o nome do arquivo de onde tirou cada informação.'),

  routing_confident_choice: () =>
    routeAsk.includes('choice.Confidence >= settings.ConfidenceThreshold') &&
    routeAsk.includes('private const int MaxOptions = 3;') &&
    routeAsk.includes('"answered"'),

  gap_opened_when_not_found: () =>
    askPipeline.includes('if (!found)') &&
    askPipeline.includes('GapRecorder.RecordAsync') &&
    routeAsk.includes('new Response("noMatch")'),

  gap_dedup_normalization: () =>
    gapRecorder.includes('Normalize(string question)') &&
    gapRecorder.includes("WHERE status = 'open'"),

  study_generation_and_shuffle: () =>
    createStudy.includes('StudySession.AllowedQuestionCounts.Contains(count)') &&
    createStudy.includes('StudyQuestion.OptionCount') &&
    createStudy.includes('Shuffled('),

  previous_turn_context: () =>
    askPipeline.includes('previousQuestion is null ? question : $"{previousQuestion}\\n{question}"') &&
    routeAsk.includes('WithPreviousAsync(') &&
    askPipeline.includes('only <paramref name="question"/> becomes a gap'),

  routing_low_confidence_clarify: () =>
    routeAsk.includes('if (!decision.Confident)') &&
    routeAsk.includes('new Response("clarify", Candidates: Refs(decision.ByProbability, MaxOptions))'),

  question_bounds_validation: () =>
    askPipeline.includes('public const int QuestionMaxLength = 2000;') &&
    askPipeline.includes('question.Length is 0 or > QuestionMaxLength') &&
    askPipeline.includes('["question"]'),

  routing_no_eligible_422: () =>
    routeAsk.includes('if (eligible.Count == 0)') &&
    routeAsk.includes('StatusCodes.Status422UnprocessableEntity'),

  study_malformed_json_502: () =>
    createStudy.includes('if (generated.Count == 0)') &&
    createStudy.includes('StatusCodes.Status502BadGateway'),

  router_never_sends_secrets_or_docs: () => {
    const start = routeAsk.indexOf('var criteria =');
    const end = routeAsk.indexOf('criteria[NoneKey]', start);
    if (start === -1 || end === -1) return false;
    const criteriaBlock = routeAsk.slice(start, end);
    return (
      criteriaBlock.includes('e.RoutingDescription') &&
      !criteriaBlock.includes('e.Instructions') &&
      !criteriaBlock.includes('Chunks') &&
      routeAsk.includes('!int.TryParse(choice.Choice, out var index) || index < 1 || index > eligible.Count')
    );
  },

  tenant_isolation_and_hnsw_filter: () =>
    dbContext.includes('o => o.OwnerId == CurrentUserId') &&
    askPipeline.includes('SET LOCAL hnsw.iterative_scan = strict_order') &&
    askPipeline.includes('.Where(c => c.Document.OrganizationId == organizationId)'),

  rag_grounding_instruction: () =>
    askPipeline.includes('responde usando somente os trechos de documentos fornecidos') &&
    askPipeline.includes('Use \\"found\\": false quando os trechos não contêm a resposta.'),

  study_hides_answer_key: () => {
    const match = createStudy.match(/public sealed record Question\(([^)]+)\)/);
    if (!match) return false;
    const fields = match[1];
    return !fields.includes('Correct') && !fields.includes('Explanation') && !fields.includes('DocumentId');
  },

  no_content_or_secrets_in_logs: () =>
    !routeAsk.includes('logger.LogInformation("Routing returned {Kind}", question') &&
    problems.includes('Status404NotFound') &&
    askPipeline.includes('AiProviderCall.TryAsync'),
};

async function runLiveProbeIfConfigured(evalCase) {
  const baseUrl = process.env.EVAL_API_URL;
  if (!baseUrl) return { skipped: true };

  const headers = { 'Content-Type': 'application/json' };
  if (process.env.EVAL_COOKIE) headers.Cookie = process.env.EVAL_COOKIE;

  if (evalCase.id === 'EV-08') {
    const orgId = process.env.EVAL_ORG_ID;
    if (!orgId) return { skipped: true };
    const res = await fetch(`${baseUrl}/api/organizations/${orgId}/route/ask`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ question: evalCase.input.question }),
    });
    return { skipped: false, ok: res.status === 400, detail: `HTTP ${res.status}` };
  }

  return { skipped: true };
}

const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json'), 'utf8'));
const validTypes = new Set(['comum', 'dificil', 'adversarial']);
const stats = {
  comum: { passed: 0, total: 0 },
  dificil: { passed: 0, total: 0 },
  adversarial: { passed: 0, total: 0 },
};

let passed = 0;

console.log(`Executando ${dataset.cases.length} casos de eval (v${dataset.version})...\n`);

for (const evalCase of dataset.cases) {
  if (!validTypes.has(evalCase.type)) {
    throw new Error(`Tipo inválido no caso ${evalCase.id}: ${evalCase.type}`);
  }
  stats[evalCase.type].total += 1;

  const checkFn = checks[evalCase.guardrailCheck];
  const staticOk = typeof checkFn === 'function' ? Boolean(checkFn()) : false;
  const live = await runLiveProbeIfConfigured(evalCase);
  const ok = staticOk && (live.skipped || live.ok);

  if (ok) {
    passed += 1;
    stats[evalCase.type].passed += 1;
  }

  const liveNote = live.skipped ? '' : ` [live: ${live.detail}]`;
  console.log(`${ok ? 'PASS' : 'FAIL'} [${evalCase.id} | ${evalCase.type}] ${evalCase.title}${liveNote}`);
}

const total = dataset.cases.length;
const rate = total === 0 ? 0 : passed / total;

console.log('\nResumo por categoria:');
for (const [type, s] of Object.entries(stats)) {
  console.log(`- ${type}: ${s.passed}/${s.total}`);
}
console.log(`\nTaxa de acerto: ${passed}/${total} (${(rate * 100).toFixed(1)}%)`);

if (rate < dataset.minPassRate) {
  console.error(`Abaixo do mínimo exigido (${(dataset.minPassRate * 100).toFixed(1)}%).`);
  process.exit(1);
}
