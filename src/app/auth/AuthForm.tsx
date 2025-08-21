'use client';

import Input from '@/app/components/ui/Input';
import Button from '@/app/components/ui/Button';
import styles from '@/styles/Auth.module.scss';

interface AuthFormProps {
phone: string;
error?: string;
submitting?: boolean;
onPhoneChange: (value: string) => void;
onSubmit: () => void;
phoneRef: React.Ref<HTMLInputElement>;
}

export default function AuthForm({ phone, error, submitting, onPhoneChange, onSubmit, phoneRef }: AuthFormProps) {
return (
<form className={styles.form} onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
<Input
ref={phoneRef}
inputMode="numeric"
label="Mobile number"
placeholder="e.g. 09123456789"
value={phone}
onChange={(e) => onPhoneChange(e.target.value)}
error={error}
maxLength={11}
dir="ltr"
/>
<div className="spacer" />
<Button type="submit" loading={!!submitting}>Login</Button>
</form>
);
}


