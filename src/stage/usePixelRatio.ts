import { useEffect, useState } from 'react';
import { pixelRatio } from '../app/bigScreen';

/** Changes when the window moves to another screen or the page is zoomed. */
export function usePixelRatio(): number {
  const [ratio, setRatio] = useState(pixelRatio);
  useEffect(() => {
    const query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    const change = () => setRatio(pixelRatio());
    query.addEventListener('change', change);
    window.addEventListener('resize', change);
    return () => {
      query.removeEventListener('change', change);
      window.removeEventListener('resize', change);
    };
  }, [ratio]);
  return ratio;
}
