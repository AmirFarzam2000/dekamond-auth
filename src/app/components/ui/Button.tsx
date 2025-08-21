'use client';
import { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.scss';
import Spinner from './Spinner';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
}

export default function Button({ loading, children, disabled, ...props }: ButtonProps) {
    const isDisabled = disabled || loading;
    return (
        <button className={styles.button} disabled={isDisabled} {...props}>
            {loading ? <div className={styles.dashboard}>
                <Spinner label="Loading" />
            </div> : children}
        </button>
    );
}