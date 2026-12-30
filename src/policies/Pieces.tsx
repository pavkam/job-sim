import type { Piece } from './words';

/** Amounts strong, the rest as it is. */
export function Pieces({ pieces }: { readonly pieces: readonly Piece[] }) {
  // Keyed by where each amount begins in the sentence.
  let at = 0;
  return pieces.map(piece => {
    const text = typeof piece === 'string' ? piece : piece.strong;
    const begins = at;
    at += text.length;
    return typeof piece === 'string' ? piece : <b key={begins}>{text}</b>;
  });
}
