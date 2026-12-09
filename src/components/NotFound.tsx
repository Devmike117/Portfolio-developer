import { useEffect } from 'react';

// Estrellas generadas con una semilla fija (mismo cielo en cada visita)
function makeStars(count: number, seed: number, minA: number, maxA: number, size = 2400) {
	let s = seed;
	const rand = () => {
		s = (s * 16807) % 2147483647;
		return s / 2147483647;
	};
	return Array.from({ length: count }, () => {
		const x = Math.round(rand() * size);
		const y = Math.round(rand() * size);
		const a = (minA + rand() * (maxA - minA)).toFixed(2);
		return `${x}px ${y}px 0 0 rgba(255,255,255,${a})`;
	}).join(',');
}

const STARS_SMALL = makeStars(400, 7, 0.15, 0.7);
const STARS_BIG = makeStars(80, 13, 0.5, 1);

// Colores de sistema de Apple (modo oscuro), simétricos para que el degradado no tenga costura
const conic =
	'[background:conic-gradient(from_0deg,#FF9F0A,#FF375F,#BF5AF2,#5E5CE6,#0A84FF,#5E5CE6,#BF5AF2,#FF375F,#FF9F0A)]';

const spin = (s: string) => `[animation:nf-spin_${s}_linear_infinite] motion-reduce:[animation:none]`;

// Entradas escalonadas con la curva "expo out"
const fade1 = '[animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.5s_both] motion-reduce:[animation:none]';
const fade2 = '[animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.65s_both] motion-reduce:[animation:none]';
const fade3 = '[animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.8s_both] motion-reduce:[animation:none]';
const fade4 = '[animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.95s_both] motion-reduce:[animation:none]';

function Disk({ half }: { half: 'front' | 'back' }) {
	const clip =
		half === 'front' ? '[clip-path:inset(50%_0_0_0)]' : '[clip-path:inset(0_0_50%_0)]';

	return (
		<div
			className={`absolute left-1/2 top-1/2 h-[240%] w-[240%] -translate-x-1/2 -translate-y-1/2 scale-y-[0.2] ${clip}`}
		>
			<div className='h-full w-full [mask-image:radial-gradient(closest-side,transparent_40%,#000_44%,#000_50%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,transparent_40%,#000_44%,#000_50%,transparent_100%)]'>
				<div className={`h-full w-full blur-[1.5px] ${conic} ${spin('10s')}`} />
			</div>
		</div>
	);
}

function BlackHole() {
	return (
		<div className='relative z-0 mx-[0.14em] h-[0.74em] w-[0.74em] [animation:nf-hole_1.8s_cubic-bezier(0.16,1,0.3,1)_0.2s_both] motion-reduce:[animation:none]'>
			{/* Resplandor ambiental */}
			<div className='absolute -inset-[70%] [animation:nf-breathe_7s_ease-in-out_infinite] motion-reduce:[animation:none]'>
				<div className={`h-full w-full rounded-full opacity-35 blur-3xl ${conic} ${spin('18s')}`} />
			</div>

			{/* Anillo de luz curvada alrededor del horizonte de sucesos */}
			<div className='absolute -inset-[7%] [mask-image:radial-gradient(closest-side,transparent_88%,#000_91%,#000_96%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,transparent_88%,#000_91%,#000_96%,transparent_100%)]'>
				<div className={`h-full w-full blur-[1px] ${conic} ${spin('9s')}`} />
			</div>

			{/* Disco de acreción: mitad trasera, núcleo, mitad delantera */}
			<Disk half='back' />
			<div className='absolute inset-0 rounded-full bg-black shadow-[0_0_30px_10px_#000]' />
			<Disk half='front' />
		</div>
	);
}

export function NotFound() {
	const path = typeof window !== 'undefined' ? window.location.pathname : '';

	{/* Título propio y sin indexar mientras se muestra el 404 */}
	useEffect(() => {
		const prevTitle = document.title;
		document.title = '404 · Perdido en el tiempo';

		const meta = document.createElement('meta');
		meta.name = 'robots';
		meta.content = 'noindex';
		document.head.appendChild(meta);

		return () => {
			document.title = prevTitle;
			meta.remove();
		};
	}, []);

	return (
		<main className='relative grid min-h-dvh place-items-center overflow-hidden bg-black px-6 text-white'>
			<style>{`
				@keyframes nf-spin { to { transform: rotate(360deg); } }
				@keyframes nf-in {
					from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
				}
				@keyframes nf-hole {
					from { opacity: 0; transform: scale(0.5); filter: blur(12px); }
				}
				@keyframes nf-breathe {
					0%, 100% { transform: scale(1); }
					50% { transform: scale(1.1); }
				}
				@keyframes nf-twinkle {
					from { opacity: 0.35; }
					to { opacity: 1; }
				}
			`}</style>

			{/* Campo de estrellas que gira muy lento: el tiempo pasa y todo cae al centro */}
			<div aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
				<div
					className={`absolute left-1/2 top-1/2 -ml-[1200px] -mt-[1200px] h-[2400px] w-[2400px] ${spin('320s')}`}
				>
					<div className='absolute left-0 top-0 h-px w-px' style={{ boxShadow: STARS_SMALL }} />
					<div
						className='absolute left-0 top-0 h-0.5 w-0.5 rounded-full [animation:nf-twinkle_6s_ease-in-out_infinite_alternate] motion-reduce:[animation:none]'
						style={{ boxShadow: STARS_BIG }}
					/>
				</div>
			</div>

			{/* Viñeta */}
			<div className='pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,#000_90%)]' />

			<div className='relative z-10 flex flex-col items-center text-center'>
				{/* 4 [agujero negro] 4 */}
				<h1
					aria-label='404'
					className='flex items-center text-[6.5rem] font-extralight leading-none tracking-tight sm:text-[11rem]'
				>
					<span className='relative z-10 [animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.1s_both] motion-reduce:[animation:none]'>
						4
					</span>
					<BlackHole />
					<span className='relative z-10 [animation:nf-in_1.2s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] motion-reduce:[animation:none]'>
						4
					</span>
				</h1>

				<p className={`mt-12 text-xs font-medium uppercase tracking-[0.3em] text-white/40 ${fade1}`}>
					NOT_FOUND
				</p>
				<h2 className={`mt-3 text-2xl font-semibold tracking-tight sm:text-3xl ${fade2}`}>
					Perdido en el tiempo
				</h2>
				<p className={`mt-3 max-w-sm text-sm text-white/50 sm:text-base ${fade3}`}>
					La ruta <code className='break-all text-white/70'>{path}</code> cayó en un agujero negro y
					ya no existe.
				</p>
				<a
					href='/'
					className={`mt-8 rounded-full bg-[#0A84FF] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#409CFF] active:scale-95 ${fade4}`}
				>
					Volver al inicio
				</a>
			</div>
		</main>
	);
}

export default NotFound;