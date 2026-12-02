import type { Place, TimelineStep } from '@/data/dates';
import { MapPin } from 'lucide-react';
import { Reveal } from './reveal';

export function Timeline({ steps, places }: { steps: TimelineStep[]; places: Place[] }) {
	return (
		<ol className='relative border-l border-rose-200 ml-3 md:ml-4'>
			{steps.map((step, i) => {
				const place = step.placeId ? places.find(p => p.id === step.placeId) : undefined;
				return (
					<li key={`${step.time}-${step.title}`} className='relative pl-8 md:pl-12 pb-12 last:pb-0'>
						<span className='absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-rose-500 ring-4 ring-[#fbf7f2]' />
						<Reveal delay={Math.min(i, 3) * 0.05}>
							<p className='text-xs uppercase tracking-widest text-rose-600 tabular-nums'>
								{step.time}
								{step.endTime && ` – ${step.endTime}`}
							</p>
							<h3 className='mt-2 text-2xl md:text-3xl font-light tracking-tight'>{step.title}</h3>
							{step.description && (
								<p className='mt-2 text-stone-600 leading-relaxed max-w-xl'>{step.description}</p>
							)}
							{place && (
								<a
									href={`#place-${place.id}`}
									className='mt-3 inline-flex items-center gap-1.5 text-sm text-stone-900 underline underline-offset-4 decoration-rose-300 hover:decoration-rose-600 transition-colors'
								>
									<MapPin size={14} />
									{place.name}
								</a>
							)}
						</Reveal>
					</li>
				);
			})}
		</ol>
	);
}
