import { useEffect, useState } from 'react';

const GLIDE_MS = 320;
const ease = (x: number) => 1 - (1 - x) ** 3;

interface Glide {
  readonly from: readonly number[];
  readonly to: readonly number[];
  readonly at: number;
}

const between = ({ from, to, at }: Glide): readonly number[] =>
  at >= 1 ? to : to.map((value, i) => (from[i] ?? value) + (value - (from[i] ?? value)) * ease(at));

const wantsStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Follows a list of numbers. Changes glide, except while `direct` is on (the hand is on it) or motion is unwanted.
 * `target` must keep its identity while its numbers stay the same.
 */
export function useGlide(target: readonly number[], direct: boolean): readonly number[] {
  const [glide, setGlide] = useState<Glide>({ from: target, to: target, at: 1 });
  let current = glide;
  if (glide.to !== target) {
    const jump = direct || target.length !== glide.to.length || wantsStillness();
    current = { from: jump ? target : between(glide), to: target, at: jump ? 1 : 0 };
    setGlide(current);
  }

  const moving = current.at < 1;
  useEffect(() => {
    if (!moving) {
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const at = Math.min(1, Math.max(0, now - start) / GLIDE_MS);
      setGlide(old => (old.to === target ? { ...old, at } : old));
      if (at < 1) {
        frame = requestAnimationFrame(step);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [moving, target]);

  return between(current);
}
