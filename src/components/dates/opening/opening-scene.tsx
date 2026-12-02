'use client';

import type { OpeningConfig, OpeningSceneId } from '@/data/dates';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChristmasBackdrop } from './christmas-scene';

/** Đăng ký các scene. Thêm scene mới: tạo Backdrop rồi thêm vào đây và vào OpeningSceneId. */
const SCENES: Record<OpeningSceneId, React.ComponentType<{ reduced: boolean }>> = {
	christmas: ChristmasBackdrop,
};

/**
 * Màn hình mở đầu toàn trang. Hiện lần lượt dòng nhỏ, tiêu đề, phụ đề rồi nút vào trang.
 * Bấm nút, Esc hoặc "Bỏ qua" để vào. Tôn trọng prefers-reduced-motion.
 */
export function OpeningScene({ config }: { config: OpeningConfig }) {
	const Backdrop = SCENES[config.scene];
	const reduced = !!useReducedMotion();
	const [open, setOpen] = useState(true);
	const [ready, setReady] = useState(false);
	const ctaRef = useRef<HTMLButtonElement>(null);

	const close = useCallback(() => setOpen(false), []);

	// Khoá cuộn trang phía sau và cho phép đóng bằng Esc khi scene đang mở
	useEffect(() => {
		if (!open) return;
		const root = document.documentElement;
		const previous = root.style.overflow;
		root.style.overflow = 'hidden';
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') close();
		};
		window.addEventListener('keydown', onKey);
		return () => {
			root.style.overflow = previous;
			window.removeEventListener('keydown', onKey);
		};
	}, [open, close]);

	// Nút vào trang hiện sau khi các dòng chữ đã xuất hiện
	useEffect(() => {
		const timer = setTimeout(() => setReady(true), reduced ? 300 : 3200);
		return () => clearTimeout(timer);
	}, [reduced]);

	useEffect(() => {
		if (ready) ctaRef.current?.focus({ preventScroll: true });
	}, [ready]);

	const step = (delay: number) => ({
		initial: { opacity: 0, y: reduced ? 0 : 14 },
		animate: { opacity: 1, y: 0 },
		transition: { delay: reduced ? 0 : delay, duration: reduced ? 0.2 : 0.9, ease: 'easeOut' as const },
	});

	return (
		<>
			{/* Không có JS thì không có cách đóng, nên ẩn scene đi */}
			<noscript>
				<style>{'.opening-scene{display:none!important}'}</style>
			</noscript>
			<AnimatePresence>
				{open && (
					<motion.div
						key='opening'
						role='dialog'
						aria-modal='true'
						aria-label={config.title}
						className='opening-scene fixed inset-0 z-[200] overflow-hidden text-white'
						exit={{
							opacity: 0,
							scale: reduced ? 1 : 1.05,
							filter: reduced ? 'blur(0px)' : 'blur(8px)',
						}}
						transition={{ duration: reduced ? 0.2 : 1, ease: 'easeInOut' }}
					>
						<Backdrop reduced={reduced} />

						<button
							type='button'
							onClick={close}
							className='absolute right-5 top-24 z-20 text-xs uppercase tracking-widest text-white/50 transition-colors hover:text-white'
						>
							Bỏ qua
						</button>

						<div className='relative z-10 flex h-full flex-col items-center justify-center px-6 pb-[24vh] text-center'>
							{config.eyebrow && (
								<motion.p
									{...step(0.6)}
									className='text-xs uppercase tracking-[0.3em] text-amber-200'
								>
									{config.eyebrow}
								</motion.p>
							)}
							<motion.h1
								{...step(1.3)}
								className='mt-6 max-w-3xl text-4xl font-light leading-[1.08] tracking-tighter drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)] md:text-7xl'
							>
								{config.title}
							</motion.h1>
							{config.subtitle && (
								<motion.p {...step(2.1)} className='mt-6 max-w-md text-base text-white/75 md:text-lg'>
									{config.subtitle}
								</motion.p>
							)}
							<div className='mt-10 h-12'>
								{ready && (
									<motion.button
										ref={ctaRef}
										type='button'
										onClick={close}
										initial={{ opacity: 0, y: reduced ? 0 : 10 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: reduced ? 0.2 : 0.7, ease: 'easeOut' }}
										className='border border-white/70 px-8 py-3 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200'
									>
										{config.cta ?? 'Mở lời mời'}
									</motion.button>
								)}
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
