import { useEffect, useRef, useState } from 'react';
import { useLocation, useMatch } from 'react-router';
import { MenuIcon } from '../app/MenuIcon';
import { fromSearch } from './address';
import { useArrival } from './arrival';
import { linkTo } from './link';
import styles from './share.module.css';

const SAID_MS = 2000;

/** In the top bar on every screen that shows someone's curves. */
export function CopyLink({ className }: { readonly className?: string | undefined }) {
  const scenario = useMatch('/country/:iso3/scenario');
  const shape = useMatch('/country/:iso3/shape');
  const watch = useMatch('/country/:iso3/watch');
  const abroad = useMatch('/country/:iso3/abroad');
  const { search } = useLocation();
  return (scenario ?? shape ?? watch ?? abroad) && fromSearch(search) !== 'damaged' ? (
    <Button className={className} />
  ) : null;
}

function Button({ className = '' }: { readonly className?: string | undefined }) {
  const { pathname, search } = useLocation();
  const [copied, setCopied] = useState(false);
  /** The link itself, where the browser doesn't let a page copy. */
  const [shown, setShown] = useState<string>();
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), SAID_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    // As it is at this moment, also while it plays.
    const month = /\/(scenario|shape)$/.test(pathname) ? 0 : useArrival.getState().month;
    const link = linkTo(pathname, search, month);
    try {
      await navigator.clipboard.writeText(link);
      setShown(undefined);
      setCopied(true);
    } catch {
      setShown(link);
    }
  };

  return (
    <span
      ref={rootRef}
      className={styles.copy}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setShown(undefined);
        }
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setShown(undefined);
          rootRef.current?.querySelector('button')?.focus();
        }
      }}
    >
      <button type="button" className={className} onClick={() => void copy()}>
        <MenuIcon name="link" />
        <span className={styles.words}>
          <span data-on={!copied}>Copy link</span>
          <span data-on={copied} aria-hidden="true">
            Link copied
          </span>
        </span>
      </button>
      <span role="status" className={styles.unseen}>
        {copied ? 'Link copied' : ''}
      </span>
      {shown !== undefined && (
        <input
          readOnly
          autoFocus
          aria-label="Link to copy"
          value={shown}
          onFocus={event => event.target.select()}
        />
      )}
    </span>
  );
}
