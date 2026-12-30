/** The answers of the model to the six questions, each worked out once. */
import type { Iso3, Scenario, Simulator } from '../contract';
import { runFor } from '../stage/runs';
import { withProgress, type Job } from '../world/progress';
import { answerTo, type Answer, type LessonQuestion, type QuestionId } from './questions';

const jobs = new WeakMap<Simulator, Map<QuestionId, Job<Answer>>>();

const TRIES = 5;

/** A run that waits is dropped when another screen asks for a newer one. Then it is asked for again. */
async function insist<T>(ask: () => Promise<T | undefined>): Promise<T> {
  for (let k = 0; k < TRIES; k++) {
    const found = await ask();
    if (found !== undefined) {
      return found;
    }
  }
  throw new Error('Another run always came first');
}

export function answerJob(simulator: Simulator, question: LessonQuestion): Job<Answer> {
  const known = jobs.get(simulator) ?? new Map<QuestionId, Job<Answer>>();
  jobs.set(simulator, known);
  const kept = known.get(question.id);
  if (kept) {
    return kept;
  }
  const job = withProgress(tell =>
    answerTo(question, {
      run: (scenario: Scenario) => insist(() => runFor(simulator, scenario)),
      runBeside: async (scenario: Scenario, iso3: Iso3) => {
        // The world keeps the simulator busy for seconds, and the people of the country are shown at once.
        await simulator.country(scenario.where);
        await insist(() => simulator.world(scenario, ({ part }) => tell(part)));
        return insist(() => simulator.runInWorld(scenario, iso3));
      },
    }),
  );
  known.set(question.id, job);
  job.promise.catch(() => known.delete(question.id));
  return job;
}
