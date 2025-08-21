'use client';

import styles from './Spinner.module.scss';

export interface SpinnerProps {
  label?: string;
}

export default function Spinner({ label = 'Loading…' }: SpinnerProps) {
  return (
    <div className={styles.root} role="status" aria-live="polite" aria-busy="true">
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.text}>{label}</span>
    </div>
  );
}


