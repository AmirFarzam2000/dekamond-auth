'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';
import { fetchRandomUser } from '@/app/lib/fetchUser';
import AuthHeader from './AuthHeader';
import AuthForm from './AuthForm';
import AuthMeta from './AuthMeta';
import useLoginForm from './useLoginForm';

export default function AuthPage() {
const { user, loaded, save } = useAuth();
const router = useRouter();

useEffect(() => {
if (loaded && user) {
router.replace('/dashboard');
}
}, [loaded, user, router]);

const form = useLoginForm({
fetchUser: fetchRandomUser,
saveUser: save,
navigate: (path) => router.replace(path),
});

return (
<main className="container">
<section className="card">
<AuthHeader title="Login" subtitle="Enter your mobile number" />
<AuthForm
phone={form.phone}
error={form.errors.phone}
submitting={form.submitting}
onPhoneChange={form.handlePhoneChange}
onSubmit={form.submit}
phoneRef={(el) => { form.phoneRef.current = el; }}
/>
<AuthMeta />
</section>
</main>
);
}