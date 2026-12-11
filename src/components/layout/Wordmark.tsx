import styles from './Wordmark.module.css';

interface WordmarkProps {
  size?: 'regular' | 'large';
}

/** Typographic logo. Decorative: the accessible name is provided by the surrounding link. */
export function Wordmark({ size = 'regular' }: WordmarkProps) {
  return (
    <span className={`${styles.wordmark} ${size === 'large' ? styles.large : ''}`} aria-hidden="true">
      <span className={styles.strong}>SNEAKER</span>
      <span className={styles.light}>NEXT</span>
    </span>
  );
}
