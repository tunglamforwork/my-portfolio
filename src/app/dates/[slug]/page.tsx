import { OpeningScene } from '@/components/dates/opening/opening-scene';
import { Photo } from '@/components/dates/photo';
import { PlaceCard } from '@/components/dates/place-card';
import { Reveal } from '@/components/dates/reveal';
import { ReviewSection } from '@/components/dates/review';
import { Timeline } from '@/components/dates/timeline';
import { DATES, formatDateVi, getDate, isPast } from '@/data/dates';
import { ArrowLeft, CalendarHeart, Clock, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

// Trạng thái "sắp tới / đã qua" phụ thuộc vào ngày hôm nay -> làm mới mỗi giờ
export const revalidate = 3600;

export function generateStaticParams() {
	return DATES.map(d => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
	const plan = getDate(params.slug);
	if (!plan) return {};
	return {
		title: plan.title,
		description: plan.invitation,
		robots: { index: false, follow: false },
		openGraph: {
			title: plan.invitation,
			description: `${formatDateVi(plan.date)} · ${plan.startTime}`,
			images: plan.cover ? [{ url: plan.cover }] : undefined,
		},
	};
}

export default function DatePage({ params }: { params: { slug: string } }) {
	const plan = getDate(params.slug);
	if (!plan) notFound();

	const past = isPast(plan);
	const firstPlace = plan.places[0];
	const time = plan.endTime ? `${plan.startTime} – ${plan.endTime}` : plan.startTime;

	return (
		<main>
			{plan.opening && <OpeningScene config={plan.opening} />}

			{/* Hero */}
			<section className='relative min-h-[88vh] flex flex-col justify-end overflow-hidden border-b border-stone-300'>
				<Photo
					src={plan.cover}
					alt={plan.title}
					className='absolute inset-0 h-full w-full rounded-none'
				/>
				<div className='absolute inset-0 bg-gradient-to-t from-[#fbf7f2] via-[#fbf7f2]/70 to-transparent' />

				<a
					href='/dates'
					className='group absolute top-6 left-6 z-10 inline-flex items-center gap-2 text-xs uppercase tracking-widest hover:text-rose-600 transition-colors'
				>
					<ArrowLeft size={14} className='group-hover:-translate-x-1 transition-transform' />
					Tất cả buổi hẹn
				</a>

				<div className='relative z-10 max-w-4xl w-full mx-auto px-6 pb-16 md:pb-24 pt-40'>
					<Reveal>
						<p className='text-xs uppercase tracking-widest text-rose-600'>
							{plan.occasion ?? (past ? 'Buổi hẹn đã qua' : 'Lời mời')}
						</p>
						<h1 className='mt-5 text-5xl md:text-8xl font-light tracking-tighter leading-[0.95]'>
							{plan.invitation}
						</h1>
					</Reveal>
					<Reveal delay={0.1}>
						<ul className='mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-3 text-stone-700'>
							<li className='flex items-center gap-2'>
								<CalendarHeart size={18} className='text-rose-500' />
								<span className='capitalize'>{formatDateVi(plan.date)}</span>
							</li>
							<li className='flex items-center gap-2'>
								<Clock size={18} className='text-rose-500' />
								{time}
							</li>
							{firstPlace && (
								<li className='flex items-center gap-2'>
									<MapPin size={18} className='text-rose-500' />
									{firstPlace.name}
								</li>
							)}
						</ul>
					</Reveal>
				</div>
			</section>

			{/* Lời nhắn + điểm hẹn */}
			<section className='py-24 md:py-32'>
				<div className='max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12'>
					<Reveal className='md:col-span-7'>
						<p className='text-xs uppercase tracking-widest text-rose-600'>Gửi em</p>
						<div className='mt-6 space-y-5 text-xl md:text-2xl font-light leading-relaxed'>
							{plan.intro.map(p => (
								<p key={p}>{p}</p>
							))}
						</div>
					</Reveal>

					{plan.meetup && (
						<Reveal delay={0.1} className='md:col-span-5'>
							<div className='border border-stone-300 p-6'>
								<p className='text-xs uppercase tracking-widest text-stone-500'>Điểm hẹn</p>
								<p className='mt-3 text-xl'>{plan.meetup.where}</p>
								{plan.meetup.note && (
									<p className='mt-2 text-stone-600 leading-relaxed'>{plan.meetup.note}</p>
								)}
								{plan.meetup.mapUrl && (
									<a
										href={plan.meetup.mapUrl}
										target='_blank'
										rel='noopener noreferrer'
										className='mt-4 inline-block text-sm underline underline-offset-4 decoration-rose-300 hover:decoration-rose-600'
									>
										Xem bản đồ
									</a>
								)}
							</div>
						</Reveal>
					)}
				</div>
			</section>

			{/* Timeline */}
			<section id='timeline' className='py-24 md:py-32 border-t border-stone-300'>
				<div className='max-w-4xl mx-auto px-6'>
					<Reveal>
						<p className='text-xs uppercase tracking-widest text-rose-600'>Timeline</p>
						<h2 className='mt-3 text-4xl md:text-6xl font-light tracking-tighter'>
							Một buổi tối <span className='italic font-serif'>sẽ như thế này</span>
						</h2>
					</Reveal>
					<div className='mt-16'>
						<Timeline steps={plan.timeline} places={plan.places} />
					</div>
				</div>
			</section>

			{/* Địa điểm */}
			{plan.places.length > 0 && (
				<section id='places' className='py-24 md:py-32 border-t border-stone-300'>
					<div className='max-w-4xl mx-auto px-6'>
						<Reveal>
							<p className='text-xs uppercase tracking-widest text-rose-600'>Địa điểm</p>
							<h2 className='mt-3 text-4xl md:text-6xl font-light tracking-tighter'>
								Mình sẽ <span className='italic font-serif'>ghé những đâu</span>
							</h2>
						</Reveal>
						<div className='mt-20 flex flex-col gap-28'>
							{plan.places.map((place, i) => (
								<PlaceCard key={place.id} place={place} index={i} />
							))}
						</div>
					</div>
				</section>
			)}

			{/* Lưu ý */}
			{plan.notes && plan.notes.length > 0 && (
				<section id='notes' className='py-24 md:py-32 border-t border-stone-300'>
					<div className='max-w-4xl mx-auto px-6'>
						<Reveal>
							<p className='text-xs uppercase tracking-widest text-rose-600'>Lưu ý nhỏ</p>
							<ul className='mt-8 space-y-4'>
								{plan.notes.map(note => (
									<li key={note} className='flex gap-4 text-lg text-stone-700 leading-relaxed'>
										<span className='mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400' />
										{note}
									</li>
								))}
							</ul>
						</Reveal>
					</div>
				</section>
			)}

			{/* Review */}
			<ReviewSection review={plan.review} isPast={past} />

			<footer className='border-t border-stone-300 py-12 text-center'>
				<a
					href='/dates'
					className='text-xs uppercase tracking-widest hover:text-rose-600 transition-colors'
				>
					← Tất cả buổi hẹn
				</a>
			</footer>
		</main>
	);
}
