'use client';

import { useEffect, useRef } from 'react';

/** Toạ độ cố định (không dùng Math.random khi render) để server và client render giống nhau. */
const STARS = Array.from({ length: 56 }, (_, i) => ({
	left: ((i * 37.7 + 11) % 100).toFixed(2),
	top: ((i * 23.9 + 5) % 60).toFixed(2),
	size: 1 + (i % 3),
	delay: ((i * 0.37) % 4).toFixed(2),
	duration: (2.5 + (i % 5) * 0.6).toFixed(1),
}));

const BULB_COLORS = ['#ff5a5a', '#ffd166', '#4ade80', '#60a5fa', '#f472b6'];

/** Bóng đèn rải dọc 4 nhịp dây đèn (đường cong bậc hai) trong viewBox 1200x100. */
const BULBS = (() => {
	const bulbs: { x: number; y: number; color: string; delay: string }[] = [];
	for (let k = 0; k < 4; k++) {
		for (const t of [0.17, 0.5, 0.83]) {
			const i = bulbs.length;
			bulbs.push({
				x: 300 * k + 300 * t,
				y: (1 - t) ** 2 * 8 + 2 * (1 - t) * t * 78 + t * t * 8,
				color: BULB_COLORS[i % BULB_COLORS.length],
				delay: ((i * 0.43) % 2.6).toFixed(2),
			});
		}
	}
	return bulbs;
})();

const ORNAMENTS = [
	{ x: 100, y: 72, color: '#ff5a5a' },
	{ x: 82, y: 112, color: '#ffd166' },
	{ x: 120, y: 118, color: '#60a5fa' },
	{ x: 66, y: 158, color: '#f472b6' },
	{ x: 102, y: 150, color: '#ff5a5a' },
	{ x: 138, y: 164, color: '#ffd166' },
	{ x: 84, y: 182, color: '#60a5fa' },
	{ x: 120, y: 184, color: '#4ade80' },
];

type Flake = { x: number; y: number; r: number; vy: number; phase: number; sway: number };

/** Tuyết rơi bằng canvas. Với reduced-motion chỉ vẽ một khung tĩnh. */
function Snow({ reduced }: { reduced: boolean }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx) return;

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		let w = 0;
		let h = 0;
		let raf = 0;
		let last = performance.now();
		let flakes: Flake[] = [];

		const spawn = (anywhere: boolean): Flake => {
			const r = 0.8 + Math.random() * 2.6;
			return {
				x: Math.random() * w,
				y: anywhere ? Math.random() * h : -8,
				r,
				vy: 0.35 + r * 0.32, // hạt to (gần) rơi nhanh hơn
				phase: Math.random() * Math.PI * 2,
				sway: 0.25 + Math.random() * 0.7,
			};
		};

		const resize = () => {
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			canvas.width = Math.floor(w * dpr);
			canvas.height = Math.floor(h * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const count = Math.min(180, Math.floor((w * h) / 9000));
			flakes = Array.from({ length: count }, () => spawn(true));
		};

		const draw = () => {
			ctx.clearRect(0, 0, w, h);
			for (const f of flakes) {
				ctx.beginPath();
				ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(255,255,255,${0.35 + f.r * 0.2})`;
				ctx.fill();
			}
		};

		const tick = (now: number) => {
			const dt = Math.min(48, now - last) / 16.67;
			last = now;
			for (let i = 0; i < flakes.length; i++) {
				const f = flakes[i];
				f.phase += 0.012 * dt;
				f.y += f.vy * dt;
				f.x += Math.sin(f.phase) * f.sway * dt;
				if (f.y > h + 8) flakes[i] = spawn(false);
			}
			draw();
			raf = requestAnimationFrame(tick);
		};

		resize();
		window.addEventListener('resize', resize);
		if (reduced) draw();
		else raf = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
		};
	}, [reduced]);

	return <canvas ref={ref} className='absolute inset-0 h-full w-full' aria-hidden='true' />;
}

function Lights() {
	return (
		<svg
			viewBox='0 0 1200 100'
			preserveAspectRatio='xMidYMin slice'
			className='absolute inset-x-0 top-0 h-24 w-full'
			aria-hidden='true'
		>
			<path
				d='M0,8 Q150,78 300,8 Q450,78 600,8 Q750,78 900,8 Q1050,78 1200,8'
				fill='none'
				stroke='#1f2a44'
				strokeWidth='2'
			/>
			{BULBS.map((b, i) => (
				<g
					key={i}
					className='animate-twinkle motion-reduce:animate-none'
					style={{ animationDelay: `${b.delay}s`, animationDuration: '2.6s' }}
				>
					<circle cx={b.x} cy={b.y + 8} r='15' fill={b.color} opacity='0.22' />
					<rect x={b.x - 2.5} y={b.y} width='5' height='5' rx='1' fill='#1f2a44' />
					<circle cx={b.x} cy={b.y + 9} r='6.5' fill={b.color} />
				</g>
			))}
		</svg>
	);
}

function Tree() {
	return (
		<svg
			viewBox='0 0 200 230'
			className='absolute bottom-0 left-1/2 h-[30vh] max-h-[320px] -translate-x-1/2'
			aria-hidden='true'
		>
			<defs>
				<linearGradient id='tree-green' x1='0' y1='0' x2='0' y2='1'>
					<stop offset='0' stopColor='#1b6b4a' />
					<stop offset='1' stopColor='#0c3a2b' />
				</linearGradient>
			</defs>
			<rect x='90' y='190' width='20' height='36' fill='#4a2f1e' />
			<polygon points='100,28 62,98 138,98' fill='url(#tree-green)' />
			<polygon points='100,62 46,142 154,142' fill='url(#tree-green)' />
			<polygon points='100,98 30,192 170,192' fill='url(#tree-green)' />
			{ORNAMENTS.map((o, i) => (
				<circle
					key={i}
					cx={o.x}
					cy={o.y}
					r='4.5'
					fill={o.color}
					className='animate-twinkle motion-reduce:animate-none'
					style={{ animationDelay: `${((i * 0.5) % 2.4).toFixed(1)}s`, animationDuration: '2.4s' }}
				/>
			))}
			<g className='origin-[100px_22px] animate-star-glow motion-reduce:animate-none'>
				<circle cx='100' cy='22' r='22' fill='#ffd166' opacity='0.3' />
			</g>
			<polygon
				points='100,6 105,17 118,18 108,26 112,39 100,32 88,39 92,26 82,18 95,17'
				fill='#ffd166'
			/>
		</svg>
	);
}

/** Cảnh đêm Giáng sinh: trời sao, trăng, dây đèn, tuyết rơi, cây thông và nền tuyết. */
export function ChristmasBackdrop({ reduced }: { reduced: boolean }) {
	return (
		<div
			className='absolute inset-0'
			style={{
				background:
					'radial-gradient(ellipse at 50% 100%, rgba(255,170,80,0.2) 0%, transparent 55%), linear-gradient(180deg, #060b1f 0%, #0b1a3a 55%, #12304a 100%)',
			}}
		>
			{STARS.map((s, i) => (
				<span
					key={i}
					className='absolute rounded-full bg-white animate-twinkle motion-reduce:animate-none'
					style={{
						left: `${s.left}%`,
						top: `${s.top}%`,
						width: s.size,
						height: s.size,
						animationDelay: `${s.delay}s`,
						animationDuration: `${s.duration}s`,
					}}
				/>
			))}

			{/* Trăng */}
			<div className='absolute right-[12%] top-[16%] h-14 w-14 rounded-full bg-amber-50 shadow-[0_0_60px_20px_rgba(255,244,214,0.22)] md:h-20 md:w-20' />

			<Lights />
			<Snow reduced={reduced} />

			{/* Nền tuyết + cây thông */}
			<Tree />
			<div className='absolute -bottom-12 left-1/2 h-28 w-[150%] -translate-x-1/2 rounded-[50%] bg-slate-100/95' />
		</div>
	);
}
