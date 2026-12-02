import type { Review } from '@/data/dates';
import { formatDateVi } from '@/lib/vi-date';
import { Heart } from 'lucide-react';
import { Photo } from './photo';
import { Reveal } from './reveal';

function Hearts({ rating }: { rating: number }) {
	return (
		<div className='flex gap-1' role='img' aria-label={`${rating} trên 5 trái tim`}>
			{[1, 2, 3, 4, 5].map(n => (
				<Heart
					key={n}
					size={22}
					className={n <= rating ? 'text-rose-500' : 'text-stone-300'}
					fill={n <= rating ? 'currentColor' : 'none'}
				/>
			))}
		</div>
	);
}

export function ReviewSection({ review, isPast }: { review?: Review; isPast: boolean }) {
	const hasReview = review && review.entries.length > 0;

	return (
		<section id='review' className='py-24 md:py-32 border-t border-stone-300'>
			<div className='max-w-4xl mx-auto px-6'>
				<Reveal>
					<p className='text-xs uppercase tracking-widest text-rose-600'>Review</p>
					<h2 className='mt-3 text-4xl md:text-6xl font-light tracking-tighter'>
						Sau buổi hẹn, <span className='italic font-serif'>mình nghĩ gì?</span>
					</h2>
				</Reveal>

				{!hasReview ? (
					<Reveal className='mt-12'>
						<div className='border border-dashed border-stone-300 p-10 text-center'>
							<Heart size={28} className='mx-auto text-rose-300' />
							<p className='mt-4 text-stone-600 max-w-md mx-auto leading-relaxed'>
								{isPast
									? 'Anh vẫn chưa viết cảm nhận cho buổi hẹn này. Sắp rồi nhé.'
									: 'Phần này sẽ được viết sau buổi hẹn: mình thấy thế nào, món nào ngon, chuyện gì đáng nhớ.'}
							</p>
						</div>
					</Reveal>
				) : (
					<div className='mt-12'>
						{(review.rating || review.headline) && (
							<Reveal>
								{review.rating ? <Hearts rating={review.rating} /> : null}
								{review.headline && (
									<p className='mt-5 text-2xl md:text-3xl font-serif italic leading-snug'>
										“{review.headline}”
									</p>
								)}
							</Reveal>
						)}

						<div className='mt-12 grid grid-cols-1 md:grid-cols-2 gap-10'>
							{review.entries.map(entry => (
								<Reveal key={`${entry.author}-${entry.writtenAt ?? entry.text.slice(0, 12)}`}>
									<figure className='border-t border-stone-900 pt-6'>
										<blockquote className='text-lg leading-relaxed text-stone-800 whitespace-pre-line'>
											{entry.text}
										</blockquote>
										<figcaption className='mt-5 text-xs uppercase tracking-widest text-stone-500'>
											{entry.author}
											{entry.writtenAt && ` · ${formatDateVi(entry.writtenAt)}`}
										</figcaption>
									</figure>
								</Reveal>
							))}
						</div>

						{review.photos && review.photos.length > 0 && (
							<Reveal className='mt-16'>
								<div className='grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4'>
									{review.photos.map((src, i) => (
										<Photo
											key={src}
											src={src}
											alt={`Ảnh trong buổi hẹn ${i + 1}`}
											className='aspect-square w-full rounded-sm'
										/>
									))}
								</div>
							</Reveal>
						)}
					</div>
				)}
			</div>
		</section>
	);
}
