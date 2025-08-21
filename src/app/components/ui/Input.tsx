'use client';
import { forwardRef, InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
label?: string;
error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, ...props }, ref) => {
return (
<label className={styles.root}>
{label && <span className={styles.label}>{label}</span>}
<input ref={ref} className={styles.input} {...props} />
{error && <span className={styles.error}>{error}</span>}
</label>
);
});

Input.displayName = 'Input';
export default Input;