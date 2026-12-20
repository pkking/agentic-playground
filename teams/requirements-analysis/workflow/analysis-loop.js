// Backstage loop of the requirements-analysis team (see ../manifest.yaml).
// Runs Ontologist → Framer → Reviewer on one round of interview notes and stops with
// either a Reviewer verdict (`done` / `ask_user`) or the inner-round limit.
//
// Launch from the main pi session (the Interviewer) with:
//   workflow({ name: "requirements-analysis: <topic>", scriptPath: "teams/requirements-analysis/workflow/analysis-loop.js",
//              args: { topic, round, ontologistInstructions? } })
// State directory per run: teams/requirements-analysis/runs/<topic>/

const teamDir = "teams/requirements-analysis";
const { topic, round, ontologistInstructions = `${teamDir}/roles/ontologist.md` } = args;
const stateDir = `${teamDir}/runs/${topic}`;
const glossary = "GLOSSARY.md";
const maxInnerRounds = 3; // r002: matches manifest budget.default.inner_rounds

const tools = ["!*", "read", "write", "bash"];
const follow = (file) => `Read ${file} first and follow it exactly.`;
const notes = `${stateDir}/01-interview-notes.md`;
const termReview = `${stateDir}/02-term-review.md`;
const draft = `${stateDir}/03-brief-draft.md`;
const reviewFile = `${stateDir}/04-review.md`;

const termSchema = {
  type: "object", required: ["terms", "questions"],
  properties: {
    terms: { type: "array", items: { type: "object", required: ["term", "status", "anchors"], properties: {
      term: { type: "string" }, status: { type: "string", enum: ["defined", "conflict", "missing", "ambiguous"] },
      anchors: { type: "array", items: { type: "string" } } } } },
    questions: { type: "array", items: { type: "string" } },
  },
};
const draftSchema = {
  type: "object", required: ["sections", "openQuestions"],
  properties: {
    sections: { type: "array", items: { type: "object", required: ["question", "anchoredStatements", "notYetAnswered"], properties: {
      question: { type: "string" }, anchoredStatements: { type: "integer" }, notYetAnswered: { type: "boolean" } } } },
    openQuestions: { type: "array", items: { type: "string" } },
  },
};
const reviewSchema = {
  type: "object", required: ["verdict", "findings", "questions"],
  properties: {
    verdict: { type: "string", enum: ["done", "revise_brief", "ask_user"] },
    findings: { type: "array", items: { type: "string" } },
    questions: { type: "array", items: { type: "string" } },
  },
};

let last = null;
for (let inner = 1; inner <= maxInnerRounds; inner++) {
  phase(`Round ${round} · pass ${inner}`);

  const terms = await agent(
    `${follow(ontologistInstructions)}\n\nTopic: ${topic}. Round: ${round}.\nInput: ${notes}. Glossary: ${glossary}.\nWrite your handoff to ${termReview} with header "from: ontologist | to: framer, interviewer | round: ${round} | pass: ${inner}". Then submit the structured result.`,
    { label: "Ontologist", tools, outputSchema: termSchema },
  );

  const brief = await agent(
    `${follow(`${teamDir}/roles/framer.md`)}\n\nTopic: ${topic}. Round: ${round}.\nInputs: ${notes} and ${termReview}. Template: ${teamDir}/templates/requirement-brief.md. Also write the glossary delta to docs/requirements/${topic}.glossary-delta.md.\nWrite the draft to ${draft}. Then submit the structured result.`,
    { label: "Framer", tools, outputSchema: draftSchema },
  );

  const review = await agent(
    `${follow(`${teamDir}/roles/reviewer.md`)}\n\nTopic: ${topic}. Round: ${round}.\nInputs: ${notes}, ${termReview}, ${draft}.\nWrite your handoff to ${reviewFile} with header "from: reviewer | to: framer, interviewer | round: ${round} | pass: ${inner} | verdict: <verdict>". Then submit the structured result.`,
    { label: "Reviewer", tools, outputSchema: reviewSchema },
  );

  last = { round, pass: inner, terms, brief, review };
  log(`Reviewer verdict: ${review.verdict}`);
  if (review.verdict !== "revise_brief") break;
}

return last;
