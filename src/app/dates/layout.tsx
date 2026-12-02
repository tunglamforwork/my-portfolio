import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Những buổi hẹn',
	description: 'Những lời mời đi chơi dành riêng cho em.',
	// Trang riêng tư, không muốn xuất hiện trên Google
	robots: { index: false, follow: false, nocache: true },
};

export default function DatesLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className='min-h-screen bg-[#fbf7f2] text-stone-900 font-[family-name:var(--font-onest)] selection:bg-rose-200'>
			{children}
		</div>
	);
}
