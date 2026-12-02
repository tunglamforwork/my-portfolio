'use client';

import BlurFade from '@/components/magicui/blur-fade';

/** Hiệu ứng hiện dần khi cuộn tới. Dùng được trong server component. */
export function Reveal({
	children,
	delay = 0,
	className,
}: {
	children: React.ReactNode;
	delay?: number;
	className?: string;
}) {
	return (
		<BlurFade inView direction='up' offset={14} delay={delay} className={className}>
			{children}
		</BlurFade>
	);
}
