'use client';
import styles from '@/styles/Landing.module.scss';
import Button from './ui/Button';
import type { StoredUser } from '@/app/lib/fetchUser';

export interface HomeViewProps {
	loaded: boolean;
	user: StoredUser | null;
	onLogin: () => void;
	onGoToDashboard: () => void;
}

export default function HomeView({ loaded, user, onLogin, onGoToDashboard }: HomeViewProps) {
	return (
		<div className={styles.hero}>
			<div className={styles.bgOrb} />
			<div className={styles.bgGrid} />
			<div className={styles.panel}>
				<h1 className={styles.title}>Dekamond</h1>
				<p className={styles.subtitle}>Fast login and user info display</p>
				{loaded && !user && (
					<Button onClick={onLogin}>
						Login
					</Button>
				)}
				{loaded && user && (
					<div className={styles.user}>
						<p>Welcome, {user.firstName} {user.lastName}</p>
						<p>{user.email}</p>
						<Button onClick={onGoToDashboard}>Go to Dashboard</Button>
					</div>
				)}
			</div>
		</div>
	);
}


