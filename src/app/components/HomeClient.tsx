'use client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import HomeView from './HomeView';

export default function HomeClient() {
	const router = useRouter();
	const { user, loaded } = useAuth();

	return (
		<HomeView
			loaded={loaded}
			user={user}
			onLogin={() => router.push('/auth')}
			onGoToDashboard={() => router.push('/dashboard')}
		/>
	);
}


