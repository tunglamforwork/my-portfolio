import { Reveal } from '@/components/dates/reveal';
import { formatDateVi, isPast, sortedDates } from '@/data/dates';
import { ArrowUpRight } from 'lucide-react';

// Trạng thái "sắp tới / đã qua" phụ thuộc vào ngày hôm nay -> làm mới mỗi giờ
export const revalidate = 3600;

export default function DatesIndex() {
	const dates = sortedDates();

	return (
		<main className='max-w-4xl mx-auto px-6 py-24 md:py-32'>
			<Reveal>
				<p className='text-xs uppercase tracking-widest text-rose-600'>Dành riêng cho em</p>
				<h1 className='mt-4 text-5xl md:text-7xl font-light tracking-tighter leading-[0.95]'>
					Những buổi hẹn <span className='italic font-serif'>của mình</span>
				</h1>
				<p className='mt-6 text-stone-600 max-w-md leading-relaxed'>
					Mỗi lời mời là một trang nhỏ: đi đâu, làm gì, mấy giờ, ăn gì. Và cuối cùng là cảm nhận sau
					buổi hẹn.
				</p>
			</Reveal>

			<div className='mt-20 border-b border-stone-300'>
				{dates.length === 0 && (
					<p className='py-10 border-t border-stone-300 text-stone-500'>
						Chưa có lời mời nào. Anh đang suy nghĩ đây.
					</p>
				)}
				{dates.map(plan => {
					const past = isPast(plan);
					return (
						<a
							key={plan.slug}
							href={`/dates/${plan.slug}`}
							className='group py-10 border-t border-stone-300 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-rose-50/60 transition-colors'
						>
							<div className='md:col-span-3 text-xs uppercase tracking-widest text-stone-500'>
								{formatDateVi(plan.date)}
							</div>
							<div className='md:col-span-7 text-2xl md:text-4xl font-light tracking-tight group-hover:pl-4 transition-all duration-300'>
								{plan.title}
							</div>
							<div className='md:col-span-2 flex justify-between items-center'>
								<span
									className={
										past
											? 'text-xs uppercase tracking-widest border border-stone-300 text-stone-500 px-3 py-1'
											: 'text-xs uppercase tracking-widest border border-rose-400 text-rose-600 px-3 py-1'
									}
								>
									{past ? 'Đã qua' : 'Sắp tới'}
								</span>
								<ArrowUpRight
									size={20}
									className='opacity-0 group-hover:opacity-100 transition-opacity'
								/>
							</div>
						</a>
					);
				})}
			</div>
		</main>
	);
}
