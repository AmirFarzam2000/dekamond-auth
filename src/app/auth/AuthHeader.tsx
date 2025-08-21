'use client';

interface AuthHeaderProps {
title: string;
subtitle?: string;
}

export default function AuthHeader({ title, subtitle }: AuthHeaderProps) {
return (
<>
<h1 className="h1">{title}</h1>
{subtitle ? <p className="p">{subtitle}</p> : null}
</>
);
}


