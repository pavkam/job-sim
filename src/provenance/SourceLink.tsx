import type { SourceRecord } from '../contract';
import { sourceName } from './plain';
import { shortTitle, webAddress } from './words';

interface SourceLinkProps {
  readonly source: SourceRecord;
  /** Names a study by its authors and year. The full title shows under the pointer. */
  readonly short?: boolean;
  /** Said instead, where there is little room. */
  readonly name?: string;
}

export function SourceLink({ source, short = false, name: given }: SourceLinkProps) {
  const address = webAddress(source.url);
  const name = given ?? (short ? shortTitle(source) : sourceName(source));
  return address ? (
    <a
      href={address}
      target="_blank"
      rel="noreferrer"
      title={name === source.title ? undefined : source.title}
    >
      {name}
    </a>
  ) : (
    <>{name}</>
  );
}
