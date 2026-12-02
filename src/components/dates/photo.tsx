import { cn } from '@/lib/utils';

/** Ảnh có nền gradient dự phòng khi chưa có file ảnh. */
export function Photo({
	src,
	alt,
	className,
}: {
	src?: string;
	alt: string;
	className?: string;
}) {
	if (!src) {
		return (
			<div
				role='img'
				aria-label={alt}
				className={cn('bg-gradient-to-br from-rose-100 via-amber-50 to-rose-200', className)}
			/>
		);
	}
	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img src={src} alt={alt} loading='lazy' className={cn('object-cover', className)} />
	);
}
