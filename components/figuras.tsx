import type { ReactNode } from 'react';

// Paleta compartida de las figuras
const ink = '#1B2440';
const thread = '#B8860B';
const blue = '#2E6E8E';
const red = '#A63A2B';
const green = '#3E7A4E';
const paper = '#F7F4EE';

export function Fig({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="my-6 not-prose">
      <div
        className="rounded-lg border p-4"
        style={{ background: paper }}
      >
        {children}
      </div>
      <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

const label = {
  fontFamily: 'var(--font-body), Georgia, serif',
  fontSize: 13,
} as const;

const labelSmall = { ...label, fontSize: 11 } as const;

// Animación de "dibujo" de un trazo: el elemento debe tener pathLength={100}
// y strokeDasharray={100}. keyTimes marca inicio y fin del trazado dentro
// del ciclo.
function Draw({ dur, from, to }: { dur: string; from: number; to: number }) {
  return (
    <animate
      attributeName="stroke-dashoffset"
      values="100;100;0;0"
      keyTimes={`0;${from};${to};1`}
      dur={dur}
      repeatCount="indefinite"
    />
  );
}

function FadeIn({ dur, from, to }: { dur: string; from: number; to: number }) {
  return (
    <animate
      attributeName="opacity"
      values="0;0;1;1"
      keyTimes={`0;${from};${to};1`}
      dur={dur}
      repeatCount="indefinite"
    />
  );
}

// Revelado progresivo: clipPath cuyo rect crece en la dirección indicada
function ClipReveal({
  id,
  x,
  y,
  width,
  height,
  dir,
  dur,
  from,
  to,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  dir: 'right' | 'down';
  dur: string;
  from: number;
  to: number;
}) {
  const attr = dir === 'right' ? 'width' : 'height';
  const max = dir === 'right' ? width : height;
  return (
    <clipPath id={id}>
      <rect x={x} y={y} width={dir === 'right' ? 0 : width} height={dir === 'down' ? 0 : height}>
        <animate
          attributeName={attr}
          values={`0;0;${max};${max}`}
          keyTimes={`0;${from};${to};1`}
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
    </clipPath>
  );
}

function bezier(t: number, p0: number, p1: number, p2: number, p3: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

/* ============ Capítulo 01: flujo de trabajo ============ */

export function FiguraFlujoTrabajo() {
  const dur = '9s';
  const caja = (
    x: number,
    texto: string,
    from: number,
    to: number,
  ) => (
    <g>
      <rect x={x} y={40} width={130} height={46} rx={8} fill={thread} fillOpacity={0} stroke={ink} strokeWidth={2}>
        <animate
          attributeName="fill-opacity"
          values="0;0;0.3;0.3"
          keyTimes={`0;${from};${to};1`}
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
      <text x={x + 65} y={68} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
        {texto}
      </text>
    </g>
  );
  const flecha = (x1: number, x2: number, from: number, to: number) => (
    <g>
      <line
        x1={x1}
        y1={63}
        x2={x2 - 4}
        y2={63}
        stroke={ink}
        strokeWidth={2}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={from} to={to} />
      </line>
      <polygon points={`${x2},63 ${x2 - 11},57 ${x2 - 11},69`} fill={ink} opacity={0}>
        <FadeIn dur={dur} from={to - 0.01} to={to + 0.02} />
      </polygon>
    </g>
  );
  return (
    <svg viewBox="0 0 660 170" width="100%" role="img" aria-label="Flujo de trabajo: arte, digitizado, muestra, producción">
      {caja(25, 'Arte', 0.04, 0.11)}
      {flecha(155, 190, 0.11, 0.17)}
      {caja(190, 'Digitizado (.EMB)', 0.17, 0.24)}
      {flecha(320, 355, 0.24, 0.3)}
      {caja(355, 'Muestra física', 0.3, 0.37)}
      {flecha(485, 520, 0.55, 0.61)}
      {caja(520, 'Producción (.DST)', 0.61, 0.68)}

      {/* Si la muestra falla, se vuelve al digitizado */}
      <g opacity={0}>
        <path
          d="M 420 90 C 390 145, 285 145, 257 92"
          fill="none"
          stroke={red}
          strokeWidth={2}
          strokeDasharray="6 4"
        />
        <polygon points="255,88 253,101 265,96" fill={red} />
        <text x={338} y={144} textAnchor="middle" fill={red} {...labelSmall} fontWeight={600}>
          ajustes
        </text>
        <FadeIn dur={dur} from={0.4} to={0.48} />
      </g>

      <text x={330} y={30} textAnchor="middle" fill={green} {...labelSmall} opacity={0}>
        La muestra física decide: se produce o se vuelve a ajustar
        <FadeIn dur={dur} from={0.74} to={0.84} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 02: tipos de puntada ============ */

export function FiguraPuntadaRecta() {
  const dur = '6s';
  const dots = Array.from({ length: 9 }).map((_, i) => {
    const t = i / 8;
    return {
      x: bezier(t, 40, 200, 460, 620),
      y: bezier(t, 150, 40, 40, 150),
    };
  });
  return (
    <svg viewBox="0 0 660 200" width="100%" role="img" aria-label="Puntada recta bordándose a lo largo de una curva">
      <defs>
        <ClipReveal id="fpr-clip" x={30} y={30} width={600} height={140} dir="right" dur={dur} from={0.05} to={0.5} />
      </defs>
      <g clipPath="url(#fpr-clip)">
        <path
          d="M 40 150 C 200 40, 460 40, 620 150"
          fill="none"
          stroke={ink}
          strokeWidth={2}
        />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={3.5} fill={ink} />
        ))}
      </g>
      <text x={330} y={185} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Cada punto es una penetración de la aguja · 1.5 – 2.5 mm entre puntos, más corto en curvas
        <FadeIn dur={dur} from={0.58} to={0.68} />
      </text>
    </svg>
  );
}

export function FiguraPuntadaSatin() {
  const dur = '7s';
  const flotante = (y: number) => (
    <line x1={425} y1={y} x2={575} y2={y + 4} stroke={ink} strokeWidth={4} strokeLinecap="round">
      <animate
        attributeName="y1"
        values={`${y};${y};${y + 7};${y + 7}`}
        keyTimes="0;0.55;0.68;1"
        dur={dur}
        repeatCount="indefinite"
      />
      <animate
        attributeName="y2"
        values={`${y + 4};${y + 4};${y + 11};${y + 11}`}
        keyTimes="0;0.55;0.68;1"
        dur={dur}
        repeatCount="indefinite"
      />
    </line>
  );
  return (
    <svg viewBox="0 0 660 230" width="100%" role="img" aria-label="Columna satín correcta y columna demasiado ancha con puntadas flotantes">
      <defs>
        <ClipReveal id="fps-clip-ok" x={145} y={36} width={110} height={150} dir="down" dur={dur} from={0.04} to={0.38} />
        <ClipReveal id="fps-clip-ancha" x={420} y={36} width={160} height={150} dir="down" dur={dur} from={0.12} to={0.46} />
      </defs>

      <text x={200} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Columna correcta
      </text>
      <g clipPath="url(#fps-clip-ok)">
        {Array.from({ length: 15 }).map((_, i) => {
          const y = 40 + i * 9;
          return (
            <line key={i} x1={155} y1={y} x2={245} y2={y + 4} stroke={ink} strokeWidth={4} strokeLinecap="round" />
          );
        })}
      </g>
      <g opacity={0}>
        <line x1={155} y1={192} x2={245} y2={192} stroke={ink} strokeWidth={1.5} />
        <line x1={155} y1={187} x2={155} y2={197} stroke={ink} strokeWidth={1.5} />
        <line x1={245} y1={187} x2={245} y2={197} stroke={ink} strokeWidth={1.5} />
        <text x={200} y={212} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          1 – 8 mm
        </text>
        <FadeIn dur={dur} from={0.4} to={0.48} />
      </g>

      <text x={500} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Columna demasiado ancha
      </text>
      <g clipPath="url(#fps-clip-ancha)">
        {Array.from({ length: 15 }).map((_, i) => {
          const y = 40 + i * 9;
          if (i === 7 || i === 8) return null;
          return (
            <line key={i} x1={425} y1={y} x2={575} y2={y + 4} stroke={ink} strokeWidth={4} strokeLinecap="round" />
          );
        })}
      </g>
      <g opacity={0}>
        {flotante(40 + 7 * 9)}
        {flotante(40 + 8 * 9)}
        <FadeIn dur={dur} from={0.27} to={0.3} />
      </g>
      <g opacity={0}>
        <text x={500} y={212} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600} fontStyle="italic">
          &gt; 8 mm · puntadas flotantes que se enganchan
        </text>
        <FadeIn dur={dur} from={0.62} to={0.72} />
      </g>
    </svg>
  );
}

export function FiguraPuntadaTatami() {
  const dur = '7s';
  const rows = Array.from({ length: 14 }).map((_, row) => ({
    y: 52 + row * 10,
    offset: (row % 4) * 7,
  }));
  return (
    <svg viewBox="0 0 660 230" width="100%" role="img" aria-label="Relleno tatami con penetraciones desfasadas">
      <defs>
        <ClipReveal id="fpt-clip" x={78} y={46} width={226} height={150} dir="down" dur={dur} from={0.04} to={0.42} />
      </defs>
      <g clipPath="url(#fpt-clip)">
        {rows.map((r, row) => (
          <g key={row}>
            <line x1={80} y1={r.y} x2={300} y2={r.y} stroke={ink} strokeWidth={2.4} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
              const x = 85 + r.offset + k * 28;
              return x < 300 ? <circle key={k} cx={x} cy={r.y} r={1.8} fill={ink} /> : null;
            })}
          </g>
        ))}
      </g>

      {/* Dirección de puntada */}
      <g opacity={0}>
        <line x1={340} y1={72} x2={420} y2={72} stroke={ink} strokeWidth={2} />
        <polygon points="422,72 411,66 411,78" fill={ink} />
        <text x={430} y={76} fill={ink} {...labelSmall}>
          dirección de puntada
        </text>
        <FadeIn dur={dur} from={0.46} to={0.54} />
      </g>

      {/* El desfase de las penetraciones */}
      <g opacity={0}>
        <line x1={85} y1={52} x2={106} y2={82} stroke={ink} strokeWidth={1.5} strokeDasharray="4 3" />
        {rows.slice(0, 4).map((r, i) => (
          <circle key={i} cx={85 + r.offset} cy={r.y} r={4} fill="none" stroke={ink} strokeWidth={1.5} />
        ))}
        <text x={340} y={110} fill={ink} {...labelSmall}>
          las penetraciones se desfasan fila a fila:
        </text>
        <text x={340} y={126} fill={ink} {...labelSmall}>
          sin líneas marcadas en la superficie
        </text>
        <FadeIn dur={dur} from={0.56} to={0.66} />
      </g>

      <text x={330} y={218} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Longitud típica 3.5 – 4.2 mm · la dirección define cómo refleja la luz
        <FadeIn dur={dur} from={0.74} to={0.84} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 02 (contornos): Triple Run, Backstitch, Stemstitch, Motif Run ============ */

// Curva compartida por las cuatro figuras de contorno
const curvePath = 'M 40 130 C 200 40, 460 40, 620 130';
const curveAt = (t: number) => ({
  x: bezier(t, 40, 200, 460, 620),
  y: bezier(t, 130, 40, 40, 130),
});

export function FiguraTripleRun() {
  const dur = '7s';
  // Puntadas base de Single Run
  const dots = Array.from({ length: 11 }).map((_, i) => curveAt(i / 10));
  return (
    <svg viewBox="0 0 660 200" width="100%" role="img" aria-label="Triple Run: cada segmento se borda tres veces">
      <defs>
        <ClipReveal id="ftr-clip-a" x={30} y={20} width={600} height={130} dir="right" dur={dur} from={0.05} to={0.28} />
        <ClipReveal id="ftr-clip-b" x={30} y={20} width={600} height={130} dir="right" dur={dur} from={0.32} to={0.5} />
        <ClipReveal id="ftr-clip-c" x={30} y={20} width={600} height={130} dir="right" dur={dur} from={0.54} to={0.72} />
      </defs>

      {/* Pasada 1 - ida */}
      <g clipPath="url(#ftr-clip-a)">
        <path d={curvePath} fill="none" stroke={ink} strokeWidth={1.4} />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={2.8} fill={ink} />
        ))}
      </g>
      {/* Pasada 2 - vuelta */}
      <g clipPath="url(#ftr-clip-b)">
        <path d={curvePath} fill="none" stroke={ink} strokeWidth={1.6} transform="translate(0,-1)" />
      </g>
      {/* Pasada 3 - ida de nuevo */}
      <g clipPath="url(#ftr-clip-c)">
        <path d={curvePath} fill="none" stroke={ink} strokeWidth={1.8} transform="translate(0,1)" />
      </g>

      {/* Flechas de dirección */}
      <g opacity={0}>
        <text x={140} y={168} fill={ink} {...labelSmall}>
          1 · ida
        </text>
        <text x={310} y={168} fill={ink} {...labelSmall}>
          2 · vuelta
        </text>
        <text x={480} y={168} fill={ink} {...labelSmall}>
          3 · ida
        </text>
        <FadeIn dur={dur} from={0.74} to={0.82} />
      </g>

      <text x={330} y={190} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Tres pasadas sobre el mismo trazo · línea con más presencia que Single Run
        <FadeIn dur={dur} from={0.82} to={0.9} />
      </text>
    </svg>
  );
}

export function FiguraBackstitch() {
  const dur = '8s';
  // Puntos a lo largo de la curva
  const n = 10;
  const pts = Array.from({ length: n + 1 }).map((_, i) => curveAt(i / n));
  // Backstitch: cada puntada retrocede al punto anterior y luego avanza dos.
  // Secuencia de puntadas (índice de inicio → fin): 0→1, 1→0, 0→2, 2→1, 1→3, 3→2, ...
  type Seg = { a: number; b: number };
  const segs: Seg[] = [];
  segs.push({ a: 0, b: 1 });
  for (let i = 1; i < n; i++) {
    segs.push({ a: i, b: i - 1 });
    segs.push({ a: i - 1, b: i + 1 });
  }
  segs.push({ a: n, b: n - 1 });

  return (
    <svg viewBox="0 0 660 200" width="100%" role="img" aria-label="Backstitch: cada puntada retrocede a la anterior">
      {/* Trazo guía tenue */}
      <path d={curvePath} fill="none" stroke={ink} strokeOpacity={0.15} strokeWidth={1} strokeDasharray="3 3" />

      {/* Segmentos secuenciales */}
      {segs.map((s, i) => {
        const t0 = 0.05 + (i / segs.length) * 0.7;
        const t1 = t0 + 0.02;
        const p0 = pts[s.a];
        const p1 = pts[s.b];
        return (
          <line
            key={i}
            x1={p0.x}
            y1={p0.y}
            x2={p1.x}
            y2={p1.y}
            stroke={ink}
            strokeWidth={i === 0 ? 2 : 1.8}
            opacity={0}
          >
            <FadeIn dur={dur} from={t0} to={t1} />
          </line>
        );
      })}

      {/* Penetraciones */}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={ink} opacity={0}>
          <FadeIn dur={dur} from={0.05 + (i / n) * 0.7} to={0.08 + (i / n) * 0.7} />
        </circle>
      ))}

      <text x={330} y={185} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Cada puntada avanza y luego retrocede al punto anterior · textura de contorno tejido
        <FadeIn dur={dur} from={0.82} to={0.9} />
      </text>
    </svg>
  );
}

export function FiguraStemstitch() {
  const dur = '8s';
  const n = 24;
  // Puntadas diagonales que se superponen media longitud
  const stitches = Array.from({ length: n }).map((_, i) => {
    const t0 = i / n;
    const t1 = (i + 2) / n;
    const p0 = curveAt(Math.min(1, t0));
    const p1 = curveAt(Math.min(1, t1));
    // Desplazamos ligeramente para dar el efecto trenzado
    const side = i % 2 === 0 ? -3 : 3;
    return { p0, p1, side };
  });
  return (
    <svg viewBox="0 0 660 200" width="100%" role="img" aria-label="Stemstitch: puntadas diagonales superpuestas que imitan un tallo bordado">
      <defs>
        <ClipReveal id="fst-clip" x={30} y={20} width={600} height={140} dir="right" dur={dur} from={0.05} to={0.7} />
      </defs>

      <g clipPath="url(#fst-clip)">
        <path d={curvePath} fill="none" stroke={ink} strokeOpacity={0.15} strokeWidth={1} strokeDasharray="3 3" />
        {stitches.map((s, i) => (
          <line
            key={i}
            x1={s.p0.x}
            y1={s.p0.y + s.side}
            x2={s.p1.x}
            y2={s.p1.y - s.side}
            stroke={ink}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        ))}
      </g>

      <text x={330} y={190} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Puntadas oblicuas superpuestas · imita el bordado a mano de tallos y curvas decorativas
        <FadeIn dur={dur} from={0.76} to={0.86} />
      </text>
    </svg>
  );
}

export function FiguraMotifRun() {
  const dur = '8s';
  const n = 9;
  // El motivo es un pequeño rombo/estrella; se estampa a lo largo de la curva.
  const motif = (cx: number, cy: number, i: number) => (
    <g key={i} opacity={0}>
      <path
        d={`M ${cx} ${cy - 8} L ${cx + 6} ${cy} L ${cx} ${cy + 8} L ${cx - 6} ${cy} Z`}
        fill="none"
        stroke={ink}
        strokeWidth={1.6}
      />
      <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke={ink} strokeWidth={1} />
      <FadeIn dur={dur} from={0.08 + (i / n) * 0.7} to={0.12 + (i / n) * 0.7} />
    </g>
  );
  const pts = Array.from({ length: n }).map((_, i) => curveAt((i + 0.5) / n));
  return (
    <svg viewBox="0 0 660 200" width="100%" role="img" aria-label="Motif Run: un motivo se repite a lo largo del trazo">
      {/* Trazo guía tenue */}
      <path d={curvePath} fill="none" stroke={ink} strokeOpacity={0.15} strokeWidth={1} strokeDasharray="3 3" />

      {pts.map((p, i) => motif(p.x, p.y, i))}

      <text x={330} y={188} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Un motivo se estampa a intervalos regulares · borde decorativo, no un contorno continuo
        <FadeIn dur={dur} from={0.82} to={0.9} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 03: compensación ============ */

export function FiguraPushPull() {
  const dur = '7s';
  return (
    <svg viewBox="0 0 660 280" width="100%" role="img" aria-label="Efecto push-pull sobre un círculo bordado">
      <defs>
        <ClipReveal id="fpp-clip" x={90} y={65} width={150} height={155} dir="down" dur={dur} from={0.03} to={0.3} />
      </defs>

      {/* Diseño digitizado */}
      <text x={165} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Diseño digitizado
      </text>
      <circle cx={165} cy={140} r={70} fill="none" stroke={ink} strokeWidth={2} strokeDasharray="6 5" />
      <g clipPath="url(#fpp-clip)">
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 80 + i * 15;
          const half = Math.sqrt(Math.max(0, 70 * 70 - (y - 140) * (y - 140)));
          return (
            <line
              key={i}
              x1={165 - half}
              y1={y}
              x2={165 + half}
              y2={y}
              stroke={thread}
              strokeWidth={2}
              opacity={0.7}
            />
          );
        })}
      </g>
      <text x={165} y={240} textAnchor="middle" fill={ink} {...labelSmall}>
        puntadas horizontales
      </text>

      {/* Flecha central */}
      <g opacity={0}>
        <line x1={280} y1={140} x2={360} y2={140} stroke={ink} strokeWidth={2} />
        <polygon points="360,140 348,134 348,146" fill={ink} />
        <text x={320} y={126} textAnchor="middle" fill={ink} {...labelSmall}>
          al bordar
        </text>
        <FadeIn dur={dur} from={0.3} to={0.38} />
      </g>

      {/* Resultado en la tela */}
      <text x={505} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Resultado en la tela
      </text>
      <circle cx={505} cy={140} r={70} fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="6 5" opacity={0.4} />
      {/* El círculo bordado se deforma: se encoge a lo ancho, crece a lo alto */}
      <g transform="translate(505,140)">
        <circle cx={0} cy={0} r={70} fill="none" stroke={red} strokeWidth={2.5} vectorEffect="non-scaling-stroke">
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1 1;1 1;0.8 1.143;0.8 1.143"
            keyTimes="0;0.4;0.62;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </circle>
      </g>

      {/* Tirón: flechas hacia adentro, horizontales */}
      <g opacity={0}>
        <g>
          <line x1={415} y1={140} x2={445} y2={140} stroke={red} strokeWidth={2} />
          <polygon points="447,140 436,134 436,146" fill={red} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="-8 0;-8 0;6 0;6 0"
            keyTimes="0;0.4;0.62;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </g>
        <g>
          <line x1={595} y1={140} x2={565} y2={140} stroke={red} strokeWidth={2} />
          <polygon points="563,140 574,134 574,146" fill={red} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="8 0;8 0;-6 0;-6 0"
            keyTimes="0;0.4;0.62;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </g>
        <text x={505} y={148} textAnchor="middle" fill={red} {...labelSmall} fontWeight={600}>
          tirón (pull)
        </text>
        <FadeIn dur={dur} from={0.4} to={0.5} />
      </g>

      {/* Empuje: flechas hacia afuera, verticales */}
      <g opacity={0}>
        <g>
          <line x1={505} y1={52} x2={505} y2={34} stroke={blue} strokeWidth={2} />
          <polygon points="505,32 499,43 511,43" fill={blue} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 8;0 8;0 -6;0 -6"
            keyTimes="0;0.4;0.62;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </g>
        <g>
          <line x1={505} y1={228} x2={505} y2={246} stroke={blue} strokeWidth={2} />
          <polygon points="505,248 499,237 511,237" fill={blue} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 -8;0 -8;0 6;0 6"
            keyTimes="0;0.4;0.62;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </g>
        <text x={583} y={60} textAnchor="middle" fill={blue} {...labelSmall} fontWeight={600}>
          empuje (push)
        </text>
        <FadeIn dur={dur} from={0.4} to={0.5} />
      </g>

      <text x={330} y={272} textAnchor="middle" fill={green} {...labelSmall} opacity={0}>
        La compensación de tirón agranda el objeto en la dirección de la puntada para contrarrestar el efecto
        <FadeIn dur={dur} from={0.68} to={0.78} />
      </text>
    </svg>
  );
}

export function FiguraCompensacion() {
  const dur = '7s';
  return (
    <svg viewBox="0 0 660 270" width="100%" role="img" aria-label="Objeto compensado que al bordarse queda del tamaño previsto">
      {/* Objeto compensado */}
      <text x={165} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Objeto compensado
      </text>
      <circle cx={165} cy={140} r={70} fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="6 5" opacity={0.5} />
      <ellipse cx={165} cy={140} rx={87} ry={61} fill="none" stroke={blue} strokeWidth={2.5} />
      <g>
        <line x1={60} y1={140} x2={78} y2={140} stroke={blue} strokeWidth={2} />
        <polygon points="58,140 70,134 70,146" fill={blue} />
        <line x1={270} y1={140} x2={252} y2={140} stroke={blue} strokeWidth={2} />
        <polygon points="272,140 260,134 260,146" fill={blue} />
      </g>
      <text x={165} y={238} textAnchor="middle" fill={ink} {...labelSmall}>
        más ancho en la dirección de la puntada
      </text>

      {/* Flecha central */}
      <g opacity={0}>
        <line x1={290} y1={140} x2={360} y2={140} stroke={ink} strokeWidth={2} />
        <polygon points="360,140 348,134 348,146" fill={ink} />
        <text x={325} y={126} textAnchor="middle" fill={ink} {...labelSmall}>
          al bordar
        </text>
        <FadeIn dur={dur} from={0.3} to={0.38} />
      </g>

      {/* Resultado: coincide con el diseño */}
      <text x={505} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Resultado en la tela
      </text>
      <circle cx={505} cy={140} r={70} fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="6 5" opacity={0.5} />
      <g transform="translate(505,140)">
        <ellipse cx={0} cy={0} rx={87} ry={61} fill="none" stroke={green} strokeWidth={2.5} vectorEffect="non-scaling-stroke">
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1 1;1 1;0.8 1.143;0.8 1.143"
            keyTimes="0;0.4;0.65;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </ellipse>
      </g>
      <text x={505} y={238} textAnchor="middle" fill={green} {...labelSmall} fontWeight={600} opacity={0}>
        el tirón lo devuelve al tamaño del diseño ✓
        <FadeIn dur={dur} from={0.68} to={0.78} />
      </text>

      <text x={330} y={264} textAnchor="middle" fill={blue} {...labelSmall} opacity={0}>
        Compensar es digitizar &quot;deformado al revés&quot; para que la tela devuelva la forma correcta
        <FadeIn dur={dur} from={0.8} to={0.88} />
      </text>
    </svg>
  );
}

export function FiguraSolapamiento() {
  const dur = '8s';
  const mover = (dx: number) => (
    <animateTransform
      attributeName="transform"
      type="translate"
      values={`0 0;0 0;${dx} 0;${dx} 0`}
      keyTimes="0;0.3;0.45;1"
      dur={dur}
      repeatCount="indefinite"
    />
  );
  return (
    <svg viewBox="0 0 660 270" width="100%" role="img" aria-label="Bordes a tope que abren un hueco frente a objetos solapados que no">
      {/* Fila 1: a tope */}
      <text x={165} y={40} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Bordes a tope
      </text>
      <g>
        <rect x={170} y={55} width={160} height={60} fill={thread} fillOpacity={0.85} />
        {mover(-5)}
      </g>
      <g>
        <rect x={330} y={55} width={160} height={60} fill={blue} fillOpacity={0.85} />
        {mover(5)}
      </g>
      <g opacity={0}>
        <line x1={330} y1={48} x2={330} y2={122} stroke={red} strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={540} y={80} fill={red} {...labelSmall} fontWeight={600}>
          ✗ hueco de tela
        </text>
        <text x={540} y={96} fill={red} {...labelSmall}>
          al tirar cada objeto
        </text>
        <FadeIn dur={dur} from={0.5} to={0.58} />
      </g>

      {/* Fila 2: con solapamiento */}
      <text x={165} y={158} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Con solapamiento
      </text>
      <g>
        <rect x={170} y={173} width={172} height={60} fill={thread} fillOpacity={0.85} />
        {mover(-5)}
      </g>
      <g>
        <rect x={330} y={173} width={160} height={60} fill={blue} fillOpacity={0.85} />
        {mover(5)}
      </g>
      <g opacity={0}>
        <text x={540} y={198} fill={green} {...labelSmall} fontWeight={600}>
          ✓ sin hueco
        </text>
        <text x={540} y={214} fill={green} {...labelSmall}>
          la unión queda tapada
        </text>
        <FadeIn dur={dur} from={0.55} to={0.63} />
      </g>

      <text x={330} y={260} textAnchor="middle" fill={blue} {...labelSmall} opacity={0}>
        El objeto de abajo se extiende 0.5 – 1 mm por debajo del de arriba
        <FadeIn dur={dur} from={0.68} to={0.78} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 04: subyacentes ============ */

export function FiguraSubyacentes() {
  const dur = '8s';
  const col = (x: number) => (
    <rect x={x} y={50} width={70} height={130} fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="4 4" />
  );
  // Puntada de cubierta (dorada) que aparece encima del subyacente
  const cubierta = (x: number, grosor: number, paso: number) => {
    const lines = [];
    for (let y = 54; y <= 176; y += paso) {
      lines.push(
        <line
          key={y}
          x1={x + 4}
          y1={y}
          x2={x + 66}
          y2={y}
          stroke={thread}
          strokeWidth={grosor}
          strokeLinecap="round"
        />,
      );
    }
    return lines;
  };
  return (
    <svg viewBox="0 0 660 250" width="100%" role="img" aria-label="Tipos de subyacente: recorrido al borde, zigzag y tatami">
      <defs>
        <ClipReveal id="fsb-clip-tatami" x={490} y={50} width={70} height={130} dir="down" dur={dur} from={0.1} to={0.35} />
      </defs>

      {/* Recorrido al borde */}
      <text x={135} y={28} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Recorrido al borde
      </text>
      {col(100)}
      <rect
        x={107}
        y={57}
        width={56}
        height={116}
        fill="none"
        stroke={blue}
        strokeWidth={2}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={0.02} to={0.27} />
      </rect>
      <g opacity={0}>
        {[57, 86, 115, 144, 173].map((y) => (
          <g key={y}>
            <circle cx={107} cy={y} r={2.2} fill={blue} />
            <circle cx={163} cy={y} r={2.2} fill={blue} />
          </g>
        ))}
        <FadeIn dur={dur} from={0.24} to={0.3} />
      </g>
      <text x={135} y={205} textAnchor="middle" fill={ink} {...labelSmall}>
        estabiliza el contorno
      </text>

      {/* Zigzag */}
      <text x={330} y={28} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Zigzag
      </text>
      {col(295)}
      <polyline
        points="302,60 358,80 302,100 358,120 302,140 358,160 302,175"
        fill="none"
        stroke={blue}
        strokeWidth={2}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={0.06} to={0.31} />
      </polyline>
      <text x={330} y={205} textAnchor="middle" fill={ink} {...labelSmall}>
        da cuerpo al satín
      </text>

      {/* Tatami de subyacente */}
      <text x={525} y={28} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Tatami ligero
      </text>
      {col(490)}
      <g clipPath="url(#fsb-clip-tatami)">
        {[62, 82, 102, 122, 142, 162].map((y, i) => (
          <line
            key={y}
            x1={496}
            y1={y}
            x2={554}
            y2={y}
            stroke={blue}
            strokeWidth={1.8}
            strokeDasharray={i % 2 === 0 ? undefined : '10 4'}
          />
        ))}
      </g>
      <text x={525} y={205} textAnchor="middle" fill={ink} {...labelSmall}>
        aplana rellenos grandes
      </text>

      {/* Cubiertas doradas: aparecen después del subyacente */}
      <g opacity={0}>
        {cubierta(100, 5, 7)}
        <FadeIn dur={dur} from={0.45} to={0.62} />
      </g>
      <g opacity={0}>
        {cubierta(295, 5, 7)}
        <FadeIn dur={dur} from={0.5} to={0.67} />
      </g>
      <g opacity={0}>
        {cubierta(490, 2.5, 5)}
        <FadeIn dur={dur} from={0.55} to={0.72} />
      </g>

      <text x={330} y={238} textAnchor="middle" fill={green} {...labelSmall}>
        El subyacente se borda primero (líneas azules) y sostiene la puntada de cubierta (dorada)
      </text>
    </svg>
  );
}

/* ============ Capítulo 05: densidad y longitud ============ */

export function FiguraDensidad() {
  const dur = '7s';
  const bloque = (x: number, spacing: number, color: string) => {
    const lines = [];
    for (let y = 50; y <= 170; y += spacing) {
      lines.push(
        <line key={y} x1={x} y1={y} x2={x + 120} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />,
      );
    }
    return lines;
  };
  // Tercer bloque centrado en (0,0) para poder animar el "fruncido" (escala vertical)
  const bloqueCentrado = (spacing: number, color: string) => {
    const lines = [];
    for (let y = -60; y <= 60; y += spacing) {
      lines.push(
        <line
          key={y}
          x1={-60}
          y1={y}
          x2={60}
          y2={y}
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />,
      );
    }
    return lines;
  };
  return (
    <svg viewBox="0 0 660 240" width="100%" role="img" aria-label="Comparación de densidades de puntada">
      <defs>
        <ClipReveal id="fdn-clip-1" x={65} y={46} width={130} height={130} dir="down" dur={dur} from={0.03} to={0.3} />
        <ClipReveal id="fdn-clip-2" x={265} y={46} width={130} height={130} dir="down" dur={dur} from={0.1} to={0.37} />
        <ClipReveal id="fdn-clip-3" x={465} y={46} width={130} height={130} dir="down" dur={dur} from={0.17} to={0.44} />
      </defs>

      <text x={130} y={28} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Abierta (0.50 mm)
      </text>
      <g clipPath="url(#fdn-clip-1)">{bloque(70, 14, thread)}</g>
      <text x={130} y={195} textAnchor="middle" fill={ink} {...labelSmall}>
        telas ligeras, menos hilo
      </text>

      <text x={330} y={28} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Estándar (0.40 mm)
      </text>
      <g clipPath="url(#fdn-clip-2)">{bloque(270, 10, thread)}</g>
      <text x={330} y={195} textAnchor="middle" fill={ink} {...labelSmall}>
        punto de partida habitual
      </text>

      <text x={530} y={28} textAnchor="middle" fill={red} {...label} fontWeight={600}>
        Excesiva (0.30 mm)
      </text>
      {/* Al terminar de bordarse, el bloque denso se frunce (se contrae) */}
      <g clipPath="url(#fdn-clip-3)">
        <g transform="translate(530,110)">
          <g>
            {bloqueCentrado(6.5, red)}
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1 1;1 1;0.94 0.86;0.94 0.86"
              keyTimes="0;0.5;0.68;1"
              dur={dur}
              repeatCount="indefinite"
            />
          </g>
        </g>
      </g>
      <text x={530} y={195} textAnchor="middle" fill={red} {...labelSmall} opacity={0}>
        riesgo: fruncido y roturas
        <FadeIn dur={dur} from={0.6} to={0.68} />
      </text>

      <text x={330} y={228} textAnchor="middle" fill={green} {...labelSmall} opacity={0}>
        Más densidad no es mejor calidad: ajusta según tela, tamaño y subyacente
        <FadeIn dur={dur} from={0.72} to={0.82} />
      </text>
    </svg>
  );
}

export function FiguraLongitudPuntada() {
  const dur = '7s';
  const arco = (cx: number, segmentos: number) => {
    const pts = [];
    for (let i = 0; i <= segmentos; i++) {
      const a = Math.PI - (Math.PI * i) / segmentos;
      pts.push({ x: cx + 110 * Math.cos(a), y: 165 - 105 * Math.sin(a) });
    }
    return pts;
  };
  const facetada = arco(165, 5);
  const suave = arco(495, 16);
  return (
    <svg viewBox="0 0 660 220" width="100%" role="img" aria-label="La misma curva con puntadas largas facetadas y puntadas cortas suaves">
      <text x={165} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Puntada larga (4 mm)
      </text>
      <path d={`M ${165 - 110} 165 A 110 105 0 0 1 ${165 + 110} 165`} fill="none" stroke={ink} strokeWidth={1} strokeDasharray="3 4" opacity={0.5} />
      <polyline
        points={facetada.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        fill="none"
        stroke={thread}
        strokeWidth={2.5}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={0.04} to={0.34} />
      </polyline>
      <g opacity={0}>
        {facetada.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={ink} />
        ))}
        <FadeIn dur={dur} from={0.3} to={0.36} />
      </g>
      <text x={165} y={200} textAnchor="middle" fill={red} {...labelSmall} fontWeight={600} opacity={0}>
        ✗ la curva se ve facetada
        <FadeIn dur={dur} from={0.4} to={0.48} />
      </text>

      <text x={495} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Puntada corta (1.0 – 1.5 mm)
      </text>
      <path d={`M ${495 - 110} 165 A 110 105 0 0 1 ${495 + 110} 165`} fill="none" stroke={ink} strokeWidth={1} strokeDasharray="3 4" opacity={0.5} />
      <polyline
        points={suave.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        fill="none"
        stroke={thread}
        strokeWidth={2.5}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={0.24} to={0.54} />
      </polyline>
      <g opacity={0}>
        {suave.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.2} fill={ink} />
        ))}
        <FadeIn dur={dur} from={0.5} to={0.56} />
      </g>
      <text x={495} y={200} textAnchor="middle" fill={green} {...labelSmall} fontWeight={600} opacity={0}>
        ✓ en curvas cerradas, acorta la puntada
        <FadeIn dur={dur} from={0.6} to={0.68} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 06: secuencia ============ */

export function FiguraSecuencia() {
  const dur = '8s';
  return (
    <svg viewBox="0 0 660 230" width="100%" role="img" aria-label="Secuencia de bordado con recorridos y recortes">
      {/* Elementos del diseño: cada uno se "borda" (se rellena) en su turno */}
      <rect x={60} y={60} width={110} height={80} rx={8} fill={thread} fillOpacity={0} stroke={ink} strokeWidth={2}>
        <animate
          attributeName="fill-opacity"
          values="0;0;0.3;0.3"
          keyTimes="0;0.04;0.22;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
      <text x={115} y={105} textAnchor="middle" fill={ink} {...label} fontWeight={700}>
        1
      </text>
      <text x={115} y={165} textAnchor="middle" fill={ink} {...labelSmall}>
        relleno fondo
      </text>

      <rect x={270} y={60} width={110} height={80} rx={8} fill={thread} fillOpacity={0} stroke={ink} strokeWidth={2}>
        <animate
          attributeName="fill-opacity"
          values="0;0;0.3;0.3"
          keyTimes="0;0.34;0.52;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
      <text x={325} y={105} textAnchor="middle" fill={ink} {...label} fontWeight={700}>
        2
      </text>
      <text x={325} y={165} textAnchor="middle" fill={ink} {...labelSmall}>
        detalles satín
      </text>

      <rect x={480} y={60} width={110} height={80} rx={8} fill={thread} fillOpacity={0} stroke={ink} strokeWidth={2}>
        <animate
          attributeName="fill-opacity"
          values="0;0;0.3;0.3"
          keyTimes="0;0.64;0.82;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
      <text x={535} y={105} textAnchor="middle" fill={ink} {...label} fontWeight={700}>
        3
      </text>
      <text x={535} y={165} textAnchor="middle" fill={ink} {...labelSmall}>
        letras al final
      </text>

      {/* Conexión sin recorte (recorrido tapado) */}
      <line
        x1={170}
        y1={100}
        x2={270}
        y2={100}
        stroke={green}
        strokeWidth={2}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100}
      >
        <Draw dur={dur} from={0.24} to={0.32} />
      </line>
      <g opacity={0}>
        <polygon points="270,100 259,94 259,106" fill={green} />
        <text x={220} y={88} textAnchor="middle" fill={green} {...labelSmall}>
          recorrido tapado
        </text>
        <FadeIn dur={dur} from={0.28} to={0.34} />
      </g>

      {/* Conexión con recorte (salto): guiones en marcha mientras es visible */}
      <g opacity={0}>
        <line x1={380} y1={100} x2={480} y2={100} stroke={red} strokeWidth={2} strokeDasharray="7 5">
          <animate attributeName="stroke-dashoffset" values="48;0" dur="1.2s" repeatCount="indefinite" />
        </line>
        <polygon points="480,100 469,94 469,106" fill={red} />
        <text x={430} y={88} textAnchor="middle" fill={red} {...labelSmall}>
          salto + recorte
        </text>
        <FadeIn dur={dur} from={0.54} to={0.6} />
      </g>

      {/* La aguja recorre la secuencia */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values="0;1;1;1;0"
          keyTimes="0;0.03;0.85;0.92;1"
          dur={dur}
          repeatCount="indefinite"
        />
        <g>
          {/* vibración de la aguja */}
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -3;0 0"
            dur="0.3s"
            repeatCount="indefinite"
          />
          <circle cx={0} cy={0} r={5} fill={ink} />
          <circle cx={0} cy={0} r={2} fill={paper} />
        </g>
        <animateMotion
          path="M 115 100 L 535 100"
          calcMode="linear"
          keyPoints="0;0;0.5;0.5;1;1"
          keyTimes="0;0.24;0.32;0.54;0.62;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      <text x={330} y={210} textAnchor="middle" fill={blue} {...labelSmall} opacity={0}>
        Ordena de fondo a detalle y agrupa por color: cada recorte y cambio de aguja cuesta tiempo × 4 cabezas
        <FadeIn dur={dur} from={0.84} to={0.92} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 07: telas y estabilizadores ============ */

export function FiguraEstabilizadores() {
  const dur = '9s';
  const capa = (
    y: number,
    h: number,
    color: string,
    texto: string,
    from: number,
    to: number,
    dashed?: boolean,
  ) => (
    <g opacity={0}>
      <rect
        x={95}
        y={y}
        width={430}
        height={h}
        fill={color}
        fillOpacity={dashed ? 0.35 : 0.8}
        stroke={color}
        strokeWidth={1}
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      <line x1={525} y1={y + h / 2} x2={548} y2={y + h / 2} stroke={ink} strokeWidth={1} opacity={0.5} />
      <text x={553} y={y + h / 2 + 4} fill={ink} {...labelSmall}>
        {texto}
      </text>
      <FadeIn dur={dur} from={from} to={to} />
    </g>
  );
  return (
    <svg viewBox="0 0 660 250" width="100%" role="img" aria-label="Corte transversal del encajado: topping, tela, estabilizador y aro">
      <text x={330} y={26} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        El sándwich del bordado (vista de corte)
      </text>

      {/* Capas: estabilizador → tela → aro → topping */}
      {capa(138, 14, '#8a8a80', 'estabilizador', 0.06, 0.14)}
      {capa(120, 16, blue, 'tela', 0.18, 0.26)}
      {capa(108, 10, '#b0a98f', 'topping (pelo)', 0.42, 0.5, true)}

      {/* Aro que sujeta el conjunto */}
      <g opacity={0}>
        <rect x={62} y={112} width={26} height={46} rx={4} fill="none" stroke={ink} strokeWidth={2.5} />
        <rect x={532} y={112} width={26} height={46} rx={4} fill="none" stroke={ink} strokeWidth={2.5} />
        <text x={75} y={180} textAnchor="middle" fill={ink} {...labelSmall}>
          aro
        </text>
        <FadeIn dur={dur} from={0.3} to={0.38} />
      </g>

      {/* Aguja que atraviesa las capas */}
      <g opacity={0}>
        <FadeIn dur={dur} from={0.55} to={0.6} />
        <g>
          <line x1={310} y1={40} x2={310} y2={92} stroke={ink} strokeWidth={3} />
          <polygon points="310,102 306,90 314,90" fill={ink} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 0;0 52;0 6;0 52;0 0;0 0"
            keyTimes="0;0.55;0.62;0.68;0.75;0.82;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </g>
      </g>

      {/* Puntadas que quedan atravesando el sándwich */}
      <g opacity={0}>
        {[290, 310, 330].map((x) => (
          <line key={x} x1={x} y1={106} x2={x} y2={154} stroke={thread} strokeWidth={3} strokeLinecap="round" />
        ))}
        <FadeIn dur={dur} from={0.78} to={0.85} />
      </g>

      <text x={330} y={235} textAnchor="middle" fill={green} {...labelSmall} opacity={0}>
        Si la tela estira → cortable · si no estira → desprendible · si tiene pelo → agrega topping
        <FadeIn dur={dur} from={0.86} to={0.94} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 08: letras pequeñas ============ */

export function FiguraLetrasPequenas() {
  const dur = '8s';
  // Letra "E" construida con columnas satín (líneas gruesas)
  const barras = [
    { x1: 0, y1: 0, x2: 0, y2: 100 },
    { x1: 4, y1: 7, x2: 62, y2: 7 },
    { x1: 4, y1: 50, x2: 50, y2: 50 },
    { x1: 4, y1: 93, x2: 62, y2: 93 },
  ];
  return (
    <svg viewBox="0 0 660 250" width="100%" role="img" aria-label="Letra a 6 milímetros bien definida y la misma letra a 3 milímetros cerrándose">
      <text x={170} y={30} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        Letra a 6 mm
      </text>
      <g transform="translate(140,60)">
        {barras.map((b, i) => (
          <g key={i} opacity={0}>
            <line {...b} stroke={thread} strokeWidth={14} strokeLinecap="round" />
            <FadeIn dur={dur} from={0.04 + i * 0.05} to={0.1 + i * 0.05} />
          </g>
        ))}
      </g>
      <text x={170} y={205} textAnchor="middle" fill={green} {...labelSmall} fontWeight={600} opacity={0}>
        ✓ los espacios entre trazos respiran
        <FadeIn dur={dur} from={0.3} to={0.38} />
      </text>

      <text x={480} y={30} textAnchor="middle" fill={ink} {...label} fontWeight={600}>
        La misma letra a 3 mm
      </text>
      {/* El grosor del hilo no escala: los trazos crecen en proporción y cierran los espacios */}
      <g transform="translate(462,88) scale(0.55)">
        {barras.map((b, i) => (
          <g key={i} opacity={0}>
            <line {...b} stroke={thread} strokeWidth={14} strokeLinecap="round">
              <animate
                attributeName="stroke-width"
                values="14;14;34;34"
                keyTimes="0;0.45;0.62;1"
                dur={dur}
                repeatCount="indefinite"
              />
            </line>
            <FadeIn dur={dur} from={0.06 + i * 0.05} to={0.12 + i * 0.05} />
          </g>
        ))}
      </g>
      <text x={480} y={205} textAnchor="middle" fill={red} {...labelSmall} fontWeight={600} opacity={0}>
        ✗ el hilo cierra los espacios: la letra se empasta
        <FadeIn dur={dur} from={0.66} to={0.74} />
      </text>

      <text x={330} y={238} textAnchor="middle" fill={blue} {...labelSmall} opacity={0}>
        El grosor del hilo es fijo: al reducir la letra, los trazos no adelgazan con ella
        <FadeIn dur={dur} from={0.78} to={0.86} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 09: producción multicabezal ============ */

export function FiguraCuatroCabezas() {
  const dur = '8s';
  const centros = [90, 250, 410, 570];
  return (
    <svg viewBox="0 0 660 235" width="100%" role="img" aria-label="Cuatro cabezas bordando el mismo diseño; una requiere revisión">
      {centros.map((cx, i) => {
        const conProblema = i === 2;
        return (
          <g key={cx}>
            <text x={cx} y={30} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
              Cabeza {i + 1}
            </text>
            <rect x={cx - 55} y={42} width={110} height={120} rx={10} fill="none" stroke={ink} strokeWidth={1.5} />
            <circle
              cx={cx}
              cy={102}
              r={30}
              fill="none"
              stroke={thread}
              strokeWidth={5}
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100}
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dashoffset"
                values={conProblema ? '100;100;28;28' : '100;100;0;0'}
                keyTimes="0;0.06;0.55;1"
                dur={dur}
                repeatCount="indefinite"
              />
            </circle>
            {conProblema ? (
              <g opacity={0}>
                <text x={cx} y={110} textAnchor="middle" fill={red} {...label} fontSize={22} fontWeight={700}>
                  !
                </text>
                <text x={cx} y={178} textAnchor="middle" fill={red} {...labelSmall} fontWeight={600}>
                  revisar tensión
                </text>
                <FadeIn dur={dur} from={0.6} to={0.68} />
              </g>
            ) : (
              <text x={cx} y={178} textAnchor="middle" fill={green} {...labelSmall} fontWeight={600} opacity={0}>
                ✓
                <FadeIn dur={dur} from={0.6} to={0.68} />
              </text>
            )}
          </g>
        );
      })}
      <text x={330} y={220} textAnchor="middle" fill={blue} {...labelSmall} opacity={0}>
        4 prendas por ciclo: la primera pieza de cada cabeza es la muestra real de esa cabeza
        <FadeIn dur={dur} from={0.72} to={0.8} />
      </text>
    </svg>
  );
}

/* ============ Capítulo 09 · las 15 agujas del cabezal ============ */

export function FiguraQuinceAgujas() {
  const n = 15;
  const startX = 55;
  const gap = 37;
  return (
    <svg
      viewBox="0 0 660 220"
      width="100%"
      role="img"
      aria-label="Barra con 15 agujas del cabezal, agrupadas en base, fijas y comodín"
    >
      {/* Barra portaagujas */}
      <rect x={40} y={50} width={580} height={18} fill={paper} stroke={ink} strokeWidth={1.4} />

      {/* Números por encima */}
      {Array.from({ length: n }).map((_, i) => {
        const x = startX + i * gap;
        return (
          <text
            key={`num-${i}`}
            x={x}
            y={38}
            textAnchor="middle"
            fill={ink}
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 10, fontWeight: 600 }}
          >
            {i + 1}
          </text>
        );
      })}

      {/* Agujas */}
      {Array.from({ length: n }).map((_, i) => {
        const x = startX + i * gap;
        const isComodin = i === n - 1;
        return (
          <g key={`needle-${i}`}>
            {/* Portaagujas */}
            <rect x={x - 5} y={68} width={10} height={14} fill={ink} />
            {/* Cuerpo de la aguja */}
            <line x1={x} y1={82} x2={x} y2={118} stroke={ink} strokeWidth={1.5} />
            <polygon points={`${x - 2},118 ${x + 2},118 ${x},124`} fill={ink} />
            {/* Marca de comodín — anillo punteado */}
            {isComodin && (
              <circle
                cx={x}
                cy={100}
                r={9}
                fill="none"
                stroke={ink}
                strokeWidth={1.2}
                strokeDasharray="2 2"
              />
            )}
          </g>
        );
      })}

      {/* Corchetes que agrupan las categorías */}
      {[
        { label: 'base — más usados', from: 0, to: 3 },
        { label: 'fijas — familias de color', from: 4, to: 13 },
        { label: 'comodín', from: 14, to: 14 },
      ].map((g, gi) => {
        const x1 = startX + g.from * gap - 12;
        const x2 = startX + g.to * gap + 12;
        const y = 148;
        return (
          <g key={`grp-${gi}`}>
            <path
              d={`M ${x1} ${y - 4} L ${x1} ${y} L ${x2} ${y} L ${x2} ${y - 4}`}
              fill="none"
              stroke={ink}
              strokeWidth={1.2}
            />
            <text
              x={(x1 + x2) / 2}
              y={y + 16}
              textAnchor="middle"
              fill={ink}
              {...labelSmall}
            >
              {g.label}
            </text>
          </g>
        );
      })}

      <text
        x={330}
        y={202}
        textAnchor="middle"
        fill={ink}
        {...labelSmall}
        opacity={0.65}
      >
        misma asignación en las 4 cabezas · una sola aguja cambia entre pedidos
      </text>
    </svg>
  );
}

/* ============ Capítulo 11 · fábula del taller ============ */

// Ilustración de apertura: un bastidor visto desde arriba con una aguja
// bordando una serie de puntadas satín. Estilo B&N minimalista, animación
// sutil (la aguja baja y sube, las puntadas aparecen una a una).
export function FiguraTaller() {
  const dur = '6s';
  const stitchN = 9;
  return (
    <svg
      viewBox="0 0 660 240"
      width="100%"
      role="img"
      aria-label="Bastidor de bordado visto desde arriba con una aguja bordando"
    >
      {/* Bastidor: dos elipses concéntricas (aro exterior + aro interior) */}
      <ellipse cx={330} cy={150} rx={200} ry={62} fill="none" stroke={ink} strokeWidth={2.4} />
      <ellipse cx={330} cy={150} rx={192} ry={54} fill="none" stroke={ink} strokeWidth={0.8} />

      {/* Tornillo del bastidor (a la derecha) */}
      <rect x={526} y={140} width={12} height={20} fill={ink} />
      <line x1={532} y1={135} x2={532} y2={165} stroke={ink} strokeWidth={0.6} />

      {/* Puntadas ya bordadas (aparecen una por una) */}
      {Array.from({ length: stitchN }).map((_, i) => {
        const x = 260 + i * 12;
        const t0 = 0.18 + i * 0.05;
        return (
          <line
            key={i}
            x1={x}
            y1={140}
            x2={x + 2}
            y2={168}
            stroke={ink}
            strokeWidth={2.8}
            strokeLinecap="round"
            opacity={0}
          >
            <animate
              attributeName="opacity"
              values="0;0;1;1"
              keyTimes={`0;${t0};${t0 + 0.03};1`}
              dur={dur}
              repeatCount="indefinite"
            />
          </line>
        );
      })}

      {/* Aguja como grupo — baja y sube en cada ciclo */}
      <g>
        {/* Cuerpo */}
        <line x1={380} y1={30} x2={380} y2={130} stroke={ink} strokeWidth={2.2} />
        {/* Punta */}
        <polygon points="376,130 384,130 380,142" fill={ink} />
        {/* Ojo */}
        <ellipse cx={380} cy={42} rx={2.4} ry={5} fill="none" stroke={ink} strokeWidth={1.2} />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0;0 22;0 0;0 0"
          keyTimes="0;0.12;0.24;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      {/* Hilo saliendo del ojo hacia arriba y a la izquierda */}
      <path
        d="M 380 42 C 340 20, 280 20, 240 40"
        fill="none"
        stroke={ink}
        strokeWidth={1.3}
      />

      {/* Etiqueta discreta */}
      <text x={330} y={225} textAnchor="middle" fill={ink} {...labelSmall} opacity={0.55}>
        el taller
      </text>
    </svg>
  );
}
