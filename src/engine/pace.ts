/**
 * Lets a long piece of work stop now and then, so that the worker hears its messages, such as a cancel. It goes by how much work
 * was done, not by the clock, which the engine never reads.
 */

/** Called after some work, as many country-months as it was. Resolves at once until enough has been done since the last pause. */
export type Pace = (work: number) => Promise<void>;

/** What a cancelled piece of work throws. */
export class Cancelled extends Error {
  constructor() {
    super('Cancelled: nobody waits for this answer any more');
  }
}

/** About 50 ms of work on a laptop, in months of one country. A month of the world is some 200 of them. */
const BETWEEN = 100;

/** Lets the messages that wait be handled. A channel, because nested timers are made to wait at least 4 ms each. */
const breathe = (): Promise<void> =>
  new Promise(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      channel.port2.close();
      resolve();
    };
    channel.port2.postMessage(undefined);
  });

export function paceFor(cancelled: () => boolean, between = BETWEEN): Pace {
  let done = 0;
  return async work => {
    if (cancelled()) {
      throw new Cancelled();
    }
    done += work;
    if (done < between) {
      return;
    }
    done = 0;
    await breathe();
    if (cancelled()) {
      throw new Cancelled();
    }
  };
}
