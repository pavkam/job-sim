import { methodParts } from './methodParts';
import styles from './MethodText.module.css';

/** The whole explanation of a method in short paragraphs, with a title where the data gives one. */
export function MethodText({ text }: { readonly text: string }) {
  return (
    <div className={styles.text}>
      {methodParts(text).map(part => (
        <div key={part.text}>
          {part.title && <h4>{part.title}</h4>}
          <p>{part.text}</p>
        </div>
      ))}
    </div>
  );
}
