import { useEffect, useMemo, useState } from 'react';
import { useLoaded, type Loaded } from '../app/simulator';

/** So many times in a row a run may lose its place. After that something is wrong, and the screen says so. */
const MOST = 5;

interface Asked<T> extends Loaded<T | undefined> {
  /** How often it was asked again. */
  readonly times: number;
  /** What is waited for now. */
  readonly promise: Promise<T | undefined>;
}

const never = () => false;

/**
 * The answer to a question to the simulator. A call whose place a newer one took answers with undefined. Then this asks again,
 * so that nobody waits for an answer that never comes, unless someone stopped it. `expected` is false where undefined is
 * the answer.
 */
export function useAsked<T>(
  ask: () => Promise<T | undefined>,
  expected = true,
  isStopped: () => boolean = never,
): Asked<T> {
  const [again, setAgain] = useState({ ask, times: 0 });
  const times = again.ask === ask ? again.times : 0;
  const { promise } = useMemo(() => ({ times, promise: ask() }), [ask, times]);
  const loaded = useLoaded(promise);
  useEffect(() => {
    let current = true;
    promise.then(
      answer => {
        if (current && expected && answer === undefined && times < MOST && !isStopped()) {
          setAgain({ ask, times: times + 1 });
        }
      },
      () => undefined,
    );
    return () => {
      current = false;
    };
  }, [promise, expected, ask, times, isStopped]);
  return {
    ...loaded,
    failed: loaded.failed === true || (expected && times === MOST),
    times,
    promise,
  };
}
