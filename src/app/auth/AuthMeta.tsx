'use client';

import styles from '@/styles/Auth.module.scss';

interface AuthMetaProps {
emailHref?: string;
homeHref?: string;
}

export default function AuthMeta({ emailHref = 'mailto:digitaldekamondco@gmail.com', homeHref = '/' }: AuthMetaProps) {
return (
<div className={styles.meta}>
<a href={emailHref}>digitaldekamondco@gmail.com</a>
<a href={homeHref}>Back to Home</a>
</div>
);
}


