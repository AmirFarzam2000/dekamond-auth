'use client';

import { useMemo, useRef, useState } from 'react';
import { loginSchema, LoginValues } from '@/app/lib/validation';
import { StoredUser } from '@/app/lib/fetchUser';

export type LoginErrors = Partial<Record<keyof LoginValues, string>>;

export interface UseLoginFormDeps {
fetchUser: () => Promise<StoredUser>;
saveUser: (u: StoredUser) => void;
navigate: (path: string) => void;
}

export function useLoginForm(deps: UseLoginFormDeps) {
const phoneRef = useRef<HTMLInputElement>(null);
const [values, setValues] = useState<LoginValues>({ phone: '' });
const [errors, setErrors] = useState<LoginErrors>({});
const [submitting, setSubmitting] = useState(false);

const validate = useMemo(() => (data: LoginValues) => {
const res = loginSchema.safeParse(data);
if (res.success) return {} as LoginErrors;
const out: LoginErrors = {};
for (const issue of res.error.issues) {
const path = issue.path[0] as keyof LoginValues;
out[path] = issue.message;
}
return out;
}, []);

function handlePhoneChange(value: string) {
const numeric = value.replace(/[^0-9]/g, '');
setValues(v => ({ ...v, phone: numeric }));
}

async function submit() {
const newErrors = validate(values);
setErrors(newErrors);
if (Object.keys(newErrors).length) {
phoneRef.current?.focus();
return;
}
try {
setSubmitting(true);
const u = await deps.fetchUser();
deps.saveUser(u);
deps.navigate('/dashboard');
} catch (e) {
alert('Login failed. Please try again.');
} finally {
setSubmitting(false);
}
}

return {
phone: values.phone,
errors,
submitting,
handlePhoneChange,
submit,
phoneRef,
};
}

export default useLoginForm;


