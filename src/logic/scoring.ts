import type { Question } from "../config/questions";
import { results, tieBreakOrder, type ResultId } from "../config/results";

/** selected: id domanda -> id risposta */
export function computeResult(
  questions: Question[],
  selected: Record<string, string>,
): ResultId {
  const ids = Object.keys(results) as ResultId[];
  const totals = Object.fromEntries(ids.map((id) => [id, 0])) as Record<ResultId, number>;

  for (const question of questions) {
    const answer = question.answers.find((a) => a.id === selected[question.id]);
    if (!answer) continue;
    for (const [id, points] of Object.entries(answer.scores)) {
      totals[id as ResultId] += points ?? 0;
    }
  }

  // Ordine di spareggio; i finali non elencati vanno in coda.
  const order = [...tieBreakOrder, ...ids.filter((id) => !tieBreakOrder.includes(id))];
  return order.reduce((best, id) => (totals[id] > totals[best] ? id : best));
}
