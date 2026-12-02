import type { Place } from '@/data/dates';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { Gallery } from './gallery';
import { Reveal } from './reveal';

export function PlaceCard({ place, index }: { place: Place; index: number }) {
	const photos = place.photos ?? [];

	return (
		<article id={`place-${place.id}`} className='scroll-mt-8'>
			<Reveal>
				<p className='text-xs uppercase tracking-widest text-rose-600'>
					{String(index + 1).padStart(2, '0')} · {place.kind}
				</p>
				<h3 className='mt-3 text-4xl md:text-6xl font-light tracking-tighter'>{place.name}</h3>
				{place.address && (
					<p className='mt-4 flex items-start gap-2 text-stone-600'>
						<MapPin size={16} className='mt-1 shrink-0' />
						<span>{place.address}</span>
					</p>
				)}
				{place.description && (
					<p className='mt-6 text-lg leading-relaxed text-stone-700 max-w-2xl'>
						{place.description}
					</p>
				)}
				{place.mapUrl && (
					<a
						href={place.mapUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='mt-6 group inline-flex items-center gap-2 text-xs uppercase tracking-widest border border-stone-900 px-5 py-3 hover:bg-stone-900 hover:text-white transition-colors'
					>
						Xem bản đồ
						<ArrowUpRight
							size={14}
							className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'
						/>
					</a>
				)}
			</Reveal>

			{/* Thông tin nhanh */}
			{place.facts && place.facts.length > 0 && (
				<Reveal className='mt-10'>
					<dl className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
						{place.facts.map(fact => (
							<div key={fact.label} className='border border-stone-200 p-5'>
								<dt className='text-xs uppercase tracking-widest text-stone-500'>{fact.label}</dt>
								<dd className='mt-2 text-lg leading-snug'>{fact.value}</dd>
							</div>
						))}
					</dl>
				</Reveal>
			)}

			{/* Gallery */}
			{photos.length > 0 && (
				<Reveal className='mt-10'>
					<Gallery photos={photos} />
					{place.photoCredit && (
						<p className='mt-3 text-xs text-stone-500'>{place.photoCredit}</p>
					)}
				</Reveal>
			)}

			{/* Menu */}
			{place.menu && place.menu.length > 0 && (
				<Reveal className='mt-14'>
					<h4 className='text-xs uppercase tracking-widest text-stone-500'>Menu</h4>
					{place.menuNote && (
						<p className='mt-3 mb-8 text-sm text-stone-500 leading-relaxed max-w-2xl'>
							{place.menuNote}
						</p>
					)}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10'>
						{place.menu.map(section => (
							<div key={section.title}>
								<h5 className='text-xl md:text-2xl font-light tracking-tight pb-3 border-b border-stone-300'>
									{section.title}
								</h5>
								<ul>
									{section.items.map(item => (
										<li
											key={item.name}
											className='py-4 border-b border-stone-200 flex items-start justify-between gap-4'
										>
											<div>
												<p className='flex flex-wrap items-center gap-2'>
													{item.name}
													{item.pick && (
														<span className='inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-rose-600 border border-rose-300 px-1.5 py-0.5'>
															<Star size={10} fill='currentColor' />
															Định gọi
														</span>
													)}
												</p>
												{item.note && (
													<p className='mt-1 text-sm text-stone-500 italic font-serif'>
														{item.note}
													</p>
												)}
											</div>
											{item.price && (
												<span className='text-stone-600 tabular-nums whitespace-nowrap'>
													{item.price}
												</span>
											)}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Reveal>
			)}
		</article>
	);
}
