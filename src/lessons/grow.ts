import { changePicture } from '../app/picture';

/** The line of a row in the overview grows into the chart of its question. */
const CHART = 'question-chart';
const PATIENCE = 600;

/** Resolves when the screen of the question stands, or after a while without it. */
async function arrived(): Promise<void> {
  const start = performance.now();
  while (
    !document.querySelector('[data-question-chart] svg') &&
    performance.now() - start < PATIENCE
  ) {
    // No frame is drawn while the browser holds the old picture, so a frame can't be waited for.
    await new Promise(resolve => setTimeout(resolve, 8));
  }
}

export function growInto(row: HTMLElement, go: () => void): void {
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Older browsers have no such picture, and simply open the question.
  if (isCalm || !('startViewTransition' in document)) {
    go();
    return;
  }
  row.style.viewTransitionName = CHART;
  changePicture('grow', {
    build: () => {
      row.style.viewTransitionName = '';
      go();
      return arrived();
    },
  });
}
