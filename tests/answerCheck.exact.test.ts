import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { practice } from "../lib/topics/s3-2-organic-classification/practice.ts";

type Q = { id?: string; question?: string; answer?: AnswerSpec };

function find(node: unknown, match: (q: Q) => boolean): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).answer && match(node as Q)) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = find(child, match);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(source: unknown, id: string): AnswerSpec {
  const q = find(source, (x) => x.id === id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

function assertExact(spec: AnswerSpec, label: string, right: string, wrong: string[]) {
  assert.equal(spec.type === "text" && spec.exact, true, `${label} should be exact`);
  assert.equal(checkAnswer(spec, right).status, "correct", `${label}: ${right}`);
  assert.equal(checkAnswer(spec, `  ${right.toUpperCase()} `).status, "correct", `${label}: case/whitespace`);
  for (const w of wrong) assert.equal(checkWithTraps(spec, w).status, "incorrect", `${label}: ${w}`);
}

test("IUPAC names are exact: one letter is a different compound", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["s3-2-organic-classification-quiz-q02", "butanal", ["butanol", "butanale"]],
  ["s3-2-organic-classification-p1-q02", "butan-2-ol", ["butan-2-al", "butan-2-one"]],
  ["s3-2-organic-classification-p1-q04", "2-bromo-3-methylbutane", ["2-bromo-3-methylbutene", "2-bromo-3-methylbutan"]],
  ["s3-2-organic-classification-quiz-q03", "ethyl ethanoate", ["ethyl ethanoite", "ethyl ethanoat"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(practice, id), id, right, wrong);
});

test("listed alternative IUPAC forms are still correct", () => {
  assert.equal(checkAnswer(specOf(practice, "s3-2-organic-classification-p1-q02"), "2-butanol").status, "correct");
});

test("questions without exact keep their typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["nucleophile"] };
  assert.equal(checkAnswer(term, "nucleophle").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "nucleophle").status, "incorrect");
});
