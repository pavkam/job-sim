import type { Run, SimulatedFigure } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { useAsked } from './asked';
import { usePlaceIn } from './place';
import { useTour } from './tour';

interface Props {
  readonly run: Run;
  readonly entry: number;
  readonly figure: SimulatedFigure;
  readonly name: string;
}

/** The (i) behind a number of the run, for the month that is on screen. The first picture of the first visit has no numbers yet. */
export function Explain({ run, entry, figure, name }: Props) {
  const inPlace = usePlaceIn();
  const asked = useAsked(run);
  if (useTour()?.step === 0) {
    return null;
  }
  return (
    <InfoButton
      name={inPlace(name)}
      beside
      question={{ kind: 'simulated', ...asked, month: entry, figure }}
    />
  );
}
