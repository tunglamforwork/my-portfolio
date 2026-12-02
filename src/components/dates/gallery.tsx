'use client';

import type { GalleryPhoto } from '@/data/dates';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

/** Gallery dạng masonry, bấm vào ảnh để xem phóng to (Esc đóng, phím mũi tên chuyển ảnh). */
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
	const [index, setIndex] = useState<number | null>(null);

	const close = useCallback(() => setIndex(null), []);
	const step = useCallback(
		(delta: number) =>
			setIndex(i => (i === null ? null : (i + delta + photos.length) % photos.length)),
		[photos.length]
	);

	useEffect(() => {
		if (index === null) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') close();
			else if (e.key === 'ArrowRight') step(1);
			else if (e.key === 'ArrowLeft') step(-1);
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = previousOverflow;
		};
	}, [index, close, step]);

	if (photos.length === 0) return null;

	const columns =
		photos.length === 1
			? 'columns-1'
			: photos.length === 2
				? 'columns-2'
				: 'columns-2 md:columns-3';
	const current = index === null ? null : photos[index];

	return (
		<>
			<ul className={cn('gap-3 md:gap-4', columns)}>
				{photos.map((photo, i) => (
					<li key={photo.src} className='mb-3 md:mb-4 break-inside-avoid'>
						<button
							type='button'
							onClick={() => setIndex(i)}
							aria-label={`Phóng to ảnh: ${photo.alt}`}
							style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
							className='group relative block w-full overflow-hidden rounded-sm bg-stone-200 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500'
						>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={photo.src}
								alt={photo.alt}
								width={photo.w}
								height={photo.h}
								loading='lazy'
								className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
							/>
						</button>
					</li>
				))}
			</ul>

			{current && (
				<div
					role='dialog'
					aria-modal='true'
					aria-label={current.alt}
					className='fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4'
					onClick={close}
				>
					<button
						type='button'
						onClick={close}
						aria-label='Đóng'
						className='absolute top-4 right-4 p-2 text-white/80 hover:text-white'
					>
						<X size={28} />
					</button>
					{photos.length > 1 && (
						<>
							<button
								type='button'
								onClick={e => {
									e.stopPropagation();
									step(-1);
								}}
								aria-label='Ảnh trước'
								className='absolute left-2 md:left-6 p-2 text-white/80 hover:text-white'
							>
								<ChevronLeft size={36} />
							</button>
							<button
								type='button'
								onClick={e => {
									e.stopPropagation();
									step(1);
								}}
								aria-label='Ảnh sau'
								className='absolute right-2 md:right-6 p-2 text-white/80 hover:text-white'
							>
								<ChevronRight size={36} />
							</button>
						</>
					)}
					<figure className='max-h-full max-w-5xl' onClick={e => e.stopPropagation()}>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={current.src}
							alt={current.alt}
							className='max-h-[85vh] w-auto max-w-full object-contain'
						/>
						<figcaption className='mt-3 text-center text-sm text-white/70'>
							{current.alt} · {(index ?? 0) + 1}/{photos.length}
						</figcaption>
					</figure>
				</div>
			)}
		</>
	);
}
