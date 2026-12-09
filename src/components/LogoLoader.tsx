import { useId } from "react";

const TOP =
  "M0 0H208.90A135 135 0 0 1 296.33 32.14L429.26 145.13L600 0V270H546V116.77L429.26 216L261.36 73.28A81 81 0 0 0 208.90 54H0Z";
const BOTTOM =
  "M0 135H54V216H208.90A81 81 0 0 0 289.87 132.96L338.15 173.99A135 135 0 0 1 208.90 270H0Z";
const ONE = "6,10 20,0 28,0 28,44 20,44 20,12 6,22";
const SEVEN = "0,0 28,0 28,8 15,44 6,44 19,8 0,8";

// Línea de tiempo de animación para cada pieza del logo
const piece =
  "[animation:dm-in_1s_cubic-bezier(0.16,1,0.3,1)_var(--d)_both] motion-reduce:[animation:none]";
// Curva con ligero rebote (spring) para los dígitos
const rise =
  "[animation:dm-rise_0.7s_cubic-bezier(0.34,1.56,0.64,1)_var(--d)_both] motion-reduce:[animation:none]";

// Mismo barrido (tamaño, posición y tiempos) para el logo revelado y su borde de luz
const wipe =
  "[mask-size:300%_100%] [-webkit-mask-size:300%_100%] [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat] [animation:dm-wipe_1.1s_cubic-bezier(0.4,0,0.2,1)_1.4s_both]";

type LogoLoaderProps = {
  fullScreen?: boolean;
  visible?: boolean;
  className?: string;
};

export default function LogoLoader({
  fullScreen = true,
  visible = true,
  className = "",
}: LogoLoaderProps) {
  const uid = `dm${useId().replace(/:/g, "")}`;

  return (
    <div
      role="status"
      aria-label="Cargando"
      className={`${
        fullScreen
          ? "fixed inset-0 z-[100] overflow-hidden bg-slate-50 dark:bg-slate-950 transition-opacity duration-500"
          : "relative overflow-hidden"
      } ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      } grid place-items-center ${className}`}
    >
      <style>{`
        @keyframes dm-in {
          from { opacity: 0; transform: translate(var(--x), var(--y)); }
        }
        @keyframes dm-rise {
          from { transform: translateY(52px); }
        }
        @keyframes dm-focus {
          from { opacity: 0; filter: blur(14px); transform: scale(0.92); }
        }
        @keyframes dm-gone {
          from { visibility: visible; }
          to   { visibility: hidden; }
        }
        @keyframes dm-settle {
          40% { transform: scale(1.03); }
        }
        @keyframes dm-wipe {
          from { -webkit-mask-position: 100% 0; mask-position: 100% 0; }
          to   { -webkit-mask-position: 0% 0;   mask-position: 0% 0; }
        }
        @keyframes dm-glow {
          0%   { opacity: 0; transform: scale(0.7); }
          60%  { opacity: 1; transform: scale(1); }
          100% { opacity: 0.8; transform: scale(1.06); }
        }
        @keyframes dm-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid place-items-center motion-reduce:hidden"
      >
        <div className="[animation:dm-glow_2.4s_cubic-bezier(0.16,1,0.3,1)_0.9s_both]">
          <div className="h-72 w-72 rounded-full bg-[conic-gradient(from_0deg,#007AFF,#5856D6,#AF52DE,#FF2D55,#FF9500,#007AFF)] dark:bg-[conic-gradient(from_0deg,#8D9FFF,#AA6EEE,#F5B9EA,#FF6778,#FFBA71,#8D9FFF)] opacity-60 blur-2xl dark:opacity-40 dark:blur-3xl sm:h-96 sm:w-96 [animation:dm-spin_10s_linear_infinite]" />
        </div>
      </div>

      {/* Pequeño "latido" cuando la luz termina de recorrer el logo */}
      <div className="relative [animation:dm-settle_0.9s_cubic-bezier(0.16,1,0.3,1)_2s_both] motion-reduce:[animation:none]">
        <div className="relative [animation:dm-focus_1.4s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:[animation:none]">
          {/* 1) Ensamblado pieza por pieza */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-20 -20 640 310"
            aria-hidden="true"
            className="block w-56 max-w-[70vw] sm:w-72 overflow-visible fill-slate-300 dark:fill-slate-600 [animation:dm-gone_0.01s_linear_2.55s_forwards] motion-reduce:hidden"
          >
            <defs>
              {/* Cortes de las piezas  */}
              <clipPath id={`${uid}-c1`}>
                <polygon points="-10,-10 334.44,-8.06 70.96,301.94 -10,301.94" />
              </clipPath>
              <clipPath id={`${uid}-c2`}>
                <polygon points="332.15,-10 549,-10 549,116.77 546,116.77 546,300 68.67,300" />
              </clipPath>
              <clipPath id={`${uid}-c3`}>
                <rect x="546" y="-10" width="70" height="290" />
              </clipPath>
              <clipPath id={`${uid}-c4`}>
                <rect x="440" y="220" width="120" height="50" />
              </clipPath>
            </defs>

            {/* D superior: entra desde la izquierda */}
            <g className={`${piece} [--x:-90px] [--y:0px] [--d:0s]`}>
              <g clipPath={`url(#${uid}-c1)`}>
                <path d={TOP} />
              </g>
            </g>

            {/* D inferior: sube desde abajo */}
            <g className={`${piece} [--x:0px] [--y:70px] [--d:0.08s]`}>
              <path d={BOTTOM} />
            </g>

            {/* M: baja desde arriba */}
            <g className={`${piece} [--x:0px] [--y:-70px] [--d:0.18s]`}>
              <g clipPath={`url(#${uid}-c2)`}>
                <path d={TOP} />
              </g>
            </g>

            {/* Tallo: entra desde la derecha y cierra la pieza */}
            <g className={`${piece} [--x:80px] [--y:0px] [--d:0.28s]`}>
              <g clipPath={`url(#${uid}-c3)`}>
                <path d={TOP} />
              </g>
            </g>

            {/* 1 1 7 */}
            <g clipPath={`url(#${uid}-c4)`}>
              <g transform="translate(447.00 237.00) scale(0.75)">
                <g className={`${rise} [--d:0.6s]`}>
                  <polygon points={ONE} />
                </g>
                <g transform="translate(44 0)">
                  <g className={`${rise} [--d:0.68s]`}>
                    <polygon points={ONE} />
                  </g>
                </g>
                <g transform="translate(88 0)">
                  <g className={`${rise} [--d:0.76s]`}>
                    <polygon points={SEVEN} />
                  </g>
                </g>
              </g>
            </g>
          </svg>

          {/* 2) Logo final */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 [mask-image:linear-gradient(105deg,#000_46%,transparent_54%)] [-webkit-mask-image:linear-gradient(105deg,#000_46%,transparent_54%)] ${wipe} motion-reduce:[animation:none] motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-20 -20 640 310"
              className="block h-full w-full fill-slate-900 dark:fill-white"
            >
              <path d={TOP} />
              <path d={BOTTOM} />
              <g transform="translate(447.00 237.00) scale(0.75)">
                <polygon points={ONE} />
                <g transform="translate(44 0)">
                  <polygon points={ONE} />
                </g>
                <g transform="translate(88 0)">
                  <polygon points={SEVEN} />
                </g>
              </g>
            </svg>
          </div>

          {/* 3) Borde de luz iridiscente que viaja con el barrido y deja el logo limpio */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 [mask-image:linear-gradient(105deg,transparent_40%,#000_49%,transparent_54%)] [-webkit-mask-image:linear-gradient(105deg,transparent_40%,#000_49%,transparent_54%)] ${wipe} motion-reduce:hidden`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-20 -20 640 310"
              className="block h-full w-full"
              fill={`url(#${uid}-ai)`}
            >
              <defs>
                <linearGradient
                  id={`${uid}-ai`}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="600"
                  y2="0"
                >
                  <stop offset="0" className="[stop-color:#007AFF] dark:[stop-color:#8D9FFF]" />
                  <stop offset="0.25" className="[stop-color:#5856D6] dark:[stop-color:#AA6EEE]" />
                  <stop offset="0.5" className="[stop-color:#AF52DE] dark:[stop-color:#F5B9EA]" />
                  <stop offset="0.75" className="[stop-color:#FF2D55] dark:[stop-color:#FF6778]" />
                  <stop offset="1" className="[stop-color:#FF9500] dark:[stop-color:#FFBA71]" />
                </linearGradient>
              </defs>
              <path d={TOP} />
              <path d={BOTTOM} />
              <g transform="translate(447.00 237.00) scale(0.75)">
                <polygon points={ONE} />
                <g transform="translate(44 0)">
                  <polygon points={ONE} />
                </g>
                <g transform="translate(88 0)">
                  <polygon points={SEVEN} />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}