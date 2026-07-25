import type { ReactNode } from 'react';

/* ============================================================
 * Paleta B&N minimalista
 * ============================================================ */
const ink = '#111111'; // negro para trazos, texto y estados activos
const ink2 = '#4A4A4A'; // gris oscuro — objetos primarios
const gray = '#8A8A8A'; // gris medio — secundarios / labels
const grayLight = '#D4D4D4'; // gris claro — retículas / relleno suave
const paper = '#FAFAFA'; // fondo del canvas
const surface = '#FFFFFF'; // blanco para teclas y área de trabajo
const keyDown = '#111111'; // tecla "presionada": se invierte a negro

const label = {
  fontFamily: 'var(--font-body), Georgia, serif',
  fontSize: 13,
} as const;
const labelSmall = { ...label, fontSize: 11 } as const;
const labelKey = {
  fontFamily: 'var(--font-mono), ui-monospace, monospace',
  fontSize: 12,
  fontWeight: 600,
} as const;

/* ============================================================
 * Kbd — tecla en línea para tablas y texto
 * ============================================================ */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd
      className="inline-block rounded border border-fd-border bg-fd-card px-1.5 py-0.5 text-[11px] font-mono font-semibold text-fd-foreground shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)] align-middle"
      style={{ minWidth: '1.4em', textAlign: 'center' }}
    >
      {children}
    </kbd>
  );
}

export function KbdCombo({ keys }: { keys: (string | number)[] }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap align-middle">
      {keys.map((k, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <span className="text-fd-muted-foreground text-xs">+</span>}
          <Kbd>{k}</Kbd>
        </span>
      ))}
    </span>
  );
}

/**
 * Swatch — cuadrito de color pequeño para tablas de paleta.
 * Excepción autorizada al estilo B&N: es referencia funcional, no ilustración.
 */
export function Swatch({ color }: { color: string }) {
  return (
    <span
      className="inline-block align-middle mr-1 rounded-[3px] border border-fd-border"
      style={{
        width: '0.85em',
        height: '0.85em',
        background: color,
      }}
      aria-hidden="true"
    />
  );
}

/* ============================================================
 * ShortcutDemo — envoltorio tipo Fig con título y combo de teclas
 * ============================================================ */
export function ShortcutDemo({
  title,
  keys,
  caption,
  children,
}: {
  title: string;
  keys: (string | number)[];
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-6 not-prose">
      <div className="rounded-lg border" style={{ background: paper }}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-4 py-2">
          <span className="text-sm font-semibold" style={{ color: ink }}>
            {title}
          </span>
          <KbdCombo keys={keys} />
        </div>
        <div className="p-4">{children}</div>
      </div>
      <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ============================================================
 * Helpers de animación (mismo patrón SMIL que figuras.tsx)
 * ============================================================ */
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

function FadeOut({ dur, from, to }: { dur: string; from: number; to: number }) {
  return (
    <animate
      attributeName="opacity"
      values="1;1;0;0"
      keyTimes={`0;${from};${to};1`}
      dur={dur}
      repeatCount="indefinite"
    />
  );
}

/**
 * FadePulse — aparece en [inFrom, inTo], persiste, y desaparece en [outFrom, outTo].
 * Una sola animación para no chocar con SMIL (donde la última animación sobre
 * el mismo atributo gana).
 */
function FadePulse({
  dur,
  inFrom,
  inTo,
  outFrom,
  outTo,
}: {
  dur: string;
  inFrom: number;
  inTo: number;
  outFrom: number;
  outTo: number;
}) {
  return (
    <animate
      attributeName="opacity"
      values="0;0;1;1;0;0"
      keyTimes={`0;${inFrom};${inTo};${outFrom};${outTo};1`}
      dur={dur}
      repeatCount="indefinite"
    />
  );
}

/**
 * KeyPress — tecla que se invierte a negro en la ventana [from, to].
 * El texto se anima simultáneamente de negro a blanco.
 */
function KeyPress({
  x,
  y,
  w = 34,
  h = 28,
  label: text,
  dur,
  from,
  to,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  dur: string;
  from: number;
  to: number;
}) {
  const mid = (from + to) / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill={surface}
        stroke={ink}
        strokeWidth={1.4}
      >
        <animate
          attributeName="fill"
          values={`${surface};${surface};${keyDown};${surface};${surface}`}
          keyTimes={`0;${from};${mid};${to};1`}
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fill={ink}
        {...labelKey}
      >
        {text}
        <animate
          attributeName="fill"
          values={`${ink};${ink};${surface};${ink};${ink}`}
          keyTimes={`0;${from};${mid};${to};1`}
          dur={dur}
          repeatCount="indefinite"
        />
      </text>
    </g>
  );
}

function KeyRow({
  x,
  y,
  keys,
  dur,
  from,
  to,
}: {
  x: number;
  y: number;
  keys: { label: string; w?: number }[];
  dur: string;
  from: number;
  to: number;
}) {
  let cx = x;
  const gap = 8;
  const plusW = 10;
  return (
    <g>
      {keys.map((k, i) => {
        const w = k.w ?? Math.max(28, k.label.length * 9 + 12);
        const el = (
          <g key={i}>
            {i > 0 && (
              <text
                x={cx - gap / 2 - plusW / 2}
                y={y + 20}
                textAnchor="middle"
                fill={ink}
                {...labelKey}
              >
                +
              </text>
            )}
            <KeyPress
              x={cx}
              y={y}
              w={w}
              label={k.label}
              dur={dur}
              from={from}
              to={to}
            />
          </g>
        );
        cx += w + (i < keys.length - 1 ? gap + plusW : 0);
        return el;
      })}
    </g>
  );
}

/* ============================================================
 * 01 · Ctrl+Z — Deshacer
 * ============================================================ */
export function DemoUndo() {
  const dur = '5.5s';
  return (
    <svg
      viewBox="0 0 500 200"
      width="100%"
      role="img"
      aria-label="Deshacer con Ctrl+Z"
    >
      <rect
        x={20}
        y={20}
        width={300}
        height={160}
        rx={6}
        fill={surface}
        stroke={ink}
        strokeOpacity={0.25}
      />

      {/* Objeto 1 — persistente */}
      <circle cx={100} cy={100} r={30} fill={ink2} />

      {/* Objeto 2 — recién dibujado, se deshace */}
      <g>
        <rect x={180} y={70} width={110} height={60} rx={6} fill={gray}>
          <animate
            attributeName="opacity"
            values="0;0;1;1;0;0"
            keyTimes="0;0.1;0.25;0.55;0.75;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </rect>
        <text
          x={235}
          y={105}
          textAnchor="middle"
          fill={ink}
          {...labelSmall}
          fontWeight={600}
          opacity={0}
        >
          nuevo objeto
          <animate
            attributeName="opacity"
            values="0;0;1;1;0;0"
            keyTimes="0;0.1;0.25;0.55;0.75;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </text>
      </g>

      <KeyRow
        x={355}
        y={70}
        dur={dur}
        from={0.6}
        to={0.72}
        keys={[{ label: 'Ctrl', w: 44 }, { label: 'Z' }]}
      />

      <text
        x={170}
        y={175}
        textAnchor="middle"
        fill={ink}
        {...labelSmall}
        opacity={0}
      >
        último objeto eliminado
        <FadePulse dur={dur} inFrom={0.75} inTo={0.82} outFrom={0.92} outTo={0.98} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 02 · T — TrueView
 * ============================================================ */
export function DemoTrueView() {
  const dur = '6s';
  return (
    <svg
      viewBox="0 0 500 200"
      width="100%"
      role="img"
      aria-label="Activar TrueView con T"
    >
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Vista de objetos: relleno plano */}
      <g>
        <rect x={60} y={50} width={220} height={100} rx={6} fill={grayLight} stroke={ink} strokeWidth={1.4}>
          <animate
            attributeName="opacity"
            values="1;1;0;0;1;1"
            keyTimes="0;0.35;0.45;0.7;0.8;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </rect>
      </g>

      {/* Vista TrueView: puntadas dibujadas */}
      <g opacity={0}>
        <g>
          {Array.from({ length: 22 }).map((_, i) => {
            const y = 55 + i * 4.4;
            return (
              <line
                key={i}
                x1={64}
                y1={y}
                x2={276}
                y2={y + 1.5}
                stroke={ink}
                strokeWidth={3.2}
                strokeLinecap="round"
              />
            );
          })}
        </g>
        <FadePulse dur={dur} inFrom={0.45} inTo={0.5} outFrom={0.7} outTo={0.78} />
      </g>

      <KeyRow x={385} y={70} dur={dur} from={0.35} to={0.47} keys={[{ label: 'T' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        vista realista de las puntadas
        <FadePulse dur={dur} inFrom={0.5} inTo={0.58} outFrom={0.7} outTo={0.78} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 03 · S — Show/Hide stitches
 * ============================================================ */
export function DemoShowStitches() {
  const dur = '6s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Ocultar puntadas con S">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Contorno del objeto siempre visible */}
      <rect x={60} y={50} width={220} height={100} rx={6} fill="none" stroke={ink} strokeWidth={1.4} />

      {/* Puntadas que se ocultan */}
      <g>
        {Array.from({ length: 22 }).map((_, i) => {
          const y = 55 + i * 4.4;
          return (
            <line key={i} x1={64} y1={y} x2={276} y2={y + 1.5} stroke={ink} strokeWidth={3.2} strokeLinecap="round" />
          );
        })}
        <animate
          attributeName="opacity"
          values="1;1;0;0;1;1"
          keyTimes="0;0.35;0.5;0.75;0.85;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      <KeyRow x={385} y={70} dur={dur} from={0.35} to={0.47} keys={[{ label: 'S' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        solo contornos: más fácil revisar la forma
        <FadePulse dur={dur} inFrom={0.5} inTo={0.58} outFrom={0.75} outTo={0.83} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 04 · Z / Shift+Z / 0 — Zoom
 * ============================================================ */
export function DemoZoom() {
  const dur = '9s';
  return (
    <svg viewBox="0 0 500 220" width="100%" role="img" aria-label="Zoom con Z, Shift+Z y 0">
      <rect x={20} y={20} width={300} height={180} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Diseño que se acerca y aleja — círculo con estrella hueca */}
      <g style={{ transformOrigin: '170px 110px' }}>
        <g>
          <circle cx={170} cy={110} r={38} fill={ink2} />
          <polygon
            points="170,82 176,102 197,102 180,114 186,134 170,122 154,134 160,114 143,102 164,102"
            fill={surface}
          />
        </g>
        <animateTransform
          attributeName="transform"
          type="scale"
          additive="sum"
          values="1;1;1.9;1.9;1;1;1;1"
          keyTimes="0;0.05;0.15;0.32;0.4;0.55;0.85;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      <text x={170} y={195} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Z — zoom in ×2
        <FadePulse dur={dur} inFrom={0.14} inTo={0.2} outFrom={0.32} outTo={0.36} />
      </text>
      <text x={170} y={195} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        Shift+Z — zoom out ×2
        <FadePulse dur={dur} inFrom={0.42} inTo={0.48} outFrom={0.55} outTo={0.6} />
      </text>
      <text x={170} y={195} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        0 — ajustar a todo el diseño
        <FadePulse dur={dur} inFrom={0.6} inTo={0.66} outFrom={0.85} outTo={0.9} />
      </text>

      <g>
        <g>
          <KeyPress x={355} y={40} label="Z" dur={dur} from={0.1} to={0.18} />
          <FadeOut dur={dur} from={0.38} to={0.42} />
        </g>
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={40} dur={dur} from={0.4} to={0.48} keys={[{ label: 'Shift', w: 48 }, { label: 'Z' }]} />
        <FadePulse dur={dur} inFrom={0.38} inTo={0.4} outFrom={0.58} outTo={0.62} />
      </g>
      <g opacity={0}>
        <KeyPress x={355} y={40} label="0" dur={dur} from={0.62} to={0.7} />
        <FadePulse dur={dur} inFrom={0.58} inTo={0.62} outFrom={0.85} outTo={0.9} />
      </g>
    </svg>
  );
}

/* ============================================================
 * 05 · Ctrl+1 — Espejar horizontalmente
 * ============================================================ */
export function DemoMirrorH() {
  const dur = '5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Espejar horizontalmente con Ctrl+1">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Eje de espejo */}
      <line x1={170} y1={30} x2={170} y2={170} stroke={ink} strokeOpacity={0.3} strokeDasharray="4 4" />

      <g style={{ transformOrigin: '170px 100px' }}>
        <g>
          <polygon
            points="90,80 200,80 200,60 240,100 200,140 200,120 90,120"
            fill={ink2}
            stroke={ink}
            strokeWidth={1.2}
          />
        </g>
        <animateTransform
          attributeName="transform"
          type="scale"
          additive="sum"
          values="1 1;1 1;-1 1;-1 1;1 1"
          keyTimes="0;0.4;0.55;0.85;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      <KeyRow x={355} y={70} dur={dur} from={0.4} to={0.55} keys={[{ label: 'Ctrl', w: 44 }, { label: '1' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        espejo horizontal · útil para logos en la manga contraria
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.85} outTo={0.92} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 06 · Alt+1 — Espejar verticalmente
 * ============================================================ */
export function DemoMirrorV() {
  const dur = '5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Espejar verticalmente con Alt+1">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      <line x1={30} y1={100} x2={310} y2={100} stroke={ink} strokeOpacity={0.3} strokeDasharray="4 4" />

      <g style={{ transformOrigin: '170px 100px' }}>
        <g>
          <polygon
            points="90,80 200,80 200,60 240,100 200,140 200,120 90,120"
            fill={ink2}
            stroke={ink}
            strokeWidth={1.2}
          />
        </g>
        <animateTransform
          attributeName="transform"
          type="scale"
          additive="sum"
          values="1 1;1 1;1 -1;1 -1;1 1"
          keyTimes="0;0.4;0.55;0.85;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      <KeyRow x={355} y={70} dur={dur} from={0.4} to={0.55} keys={[{ label: 'Alt', w: 38 }, { label: '1' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        espejo vertical
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.85} outTo={0.92} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 07 · H — Reshape (mostrar nodos)
 * ============================================================ */
export function DemoReshape() {
  const dur = '5s';
  const nodes: [number, number][] = [
    [80, 80],
    [150, 55],
    [230, 80],
    [260, 130],
    [190, 155],
    [110, 145],
  ];
  const nodePath = 'M 80 80 L 150 55 L 230 80 L 260 130 L 190 155 L 110 145 Z';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Editar nodos con H">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      <path d={nodePath} fill={grayLight} stroke={ink} strokeWidth={1.4} />

      {/* Nodos aparecen tras presionar H */}
      <g opacity={0}>
        {nodes.map(([x, y], i) => (
          <rect
            key={i}
            x={x - 4}
            y={y - 4}
            width={8}
            height={8}
            fill={surface}
            stroke={ink}
            strokeWidth={1.4}
          />
        ))}
        <FadeIn dur={dur} from={0.45} to={0.55} />
      </g>

      {/* Nodo que se arrastra */}
      <g opacity={0}>
        <rect x={146} y={51} width={8} height={8} fill={ink} stroke={ink} strokeWidth={1.4}>
          <animate
            attributeName="y"
            values="51;51;25;25"
            keyTimes="0;0.6;0.8;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </rect>
        <FadeIn dur={dur} from={0.55} to={0.6} />
      </g>

      <KeyRow x={385} y={70} dur={dur} from={0.35} to={0.47} keys={[{ label: 'H' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        nodos visibles: se pueden arrastrar para editar la forma
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.88} outTo={0.94} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 08 · Ctrl+G — Agrupar objetos
 * ============================================================ */
export function DemoGroup() {
  const dur = '5.5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Agrupar con Ctrl+G">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      <circle cx={110} cy={100} r={34} fill={ink2} />
      <rect x={175} y={70} width={110} height={60} rx={6} fill={gray} />

      {/* Selecciones individuales (antes) */}
      <g>
        <rect x={72} y={62} width={76} height={76} fill="none" stroke={ink} strokeDasharray="3 3" strokeWidth={1.2} />
        <rect x={170} y={65} width={120} height={70} fill="none" stroke={ink} strokeDasharray="3 3" strokeWidth={1.2} />
        <animate
          attributeName="opacity"
          values="1;1;0;0"
          keyTimes="0;0.45;0.55;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </g>

      {/* Selección grupal (después) */}
      <g opacity={0}>
        <rect x={70} y={60} width={220} height={80} fill="none" stroke={ink} strokeWidth={1.8} />
        {[
          [70, 60],
          [290, 60],
          [70, 140],
          [290, 140],
        ].map(([x, y], i) => (
          <rect key={i} x={x - 3} y={y - 3} width={6} height={6} fill={ink} />
        ))}
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.9} outTo={0.96} />
      </g>

      <KeyRow x={355} y={70} dur={dur} from={0.45} to={0.55} keys={[{ label: 'Ctrl', w: 44 }, { label: 'G' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        un solo grupo: se mueve, escala y colorea junto
        <FadePulse dur={dur} inFrom={0.6} inTo={0.68} outFrom={0.9} outTo={0.96} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 09 · Ctrl+D — Duplicar
 * ============================================================ */
export function DemoDuplicate() {
  const dur = '5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Duplicar con Ctrl+D">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Original */}
      <rect x={60} y={70} width={100} height={60} rx={6} fill={ink2} />
      <rect x={60} y={70} width={100} height={60} rx={6} fill="none" stroke={ink} strokeDasharray="3 3" />

      {/* Copia aparece desplazada */}
      <g opacity={0}>
        <rect x={175} y={85} width={100} height={60} rx={6} fill={ink2}>
          <animate
            attributeName="x"
            values="60;60;175;175"
            keyTimes="0;0.45;0.6;1"
            dur={dur}
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values="70;70;85;85"
            keyTimes="0;0.45;0.6;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </rect>
        <FadeIn dur={dur} from={0.45} to={0.5} />
      </g>

      <KeyRow x={355} y={70} dur={dur} from={0.4} to={0.5} keys={[{ label: 'Ctrl', w: 44 }, { label: 'D' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        copia sobre el original, lista para reubicar
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.88} outTo={0.94} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 10 · Tab — Siguiente objeto en la secuencia
 * ============================================================ */
export function DemoNextObject() {
  const dur = '6s';
  const objects = [
    { x: 55, y: 60, w: 60, h: 80, fill: ink2 },
    { x: 135, y: 60, w: 60, h: 80, fill: gray },
    { x: 215, y: 60, w: 60, h: 80, fill: grayLight },
  ];
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Recorrer objetos con Tab">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {objects.map((o, i) => (
        <rect key={i} x={o.x} y={o.y} width={o.w} height={o.h} rx={4} fill={o.fill} stroke={ink} strokeWidth={0.8} />
      ))}

      {/* Selector que salta */}
      <rect
        x={51}
        y={56}
        width={68}
        height={88}
        rx={4}
        fill="none"
        stroke={ink}
        strokeWidth={2.2}
      >
        <animate
          attributeName="x"
          values="51;51;131;131;211;211;51"
          keyTimes="0;0.15;0.28;0.5;0.6;0.85;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>

      {objects.map((o, i) => (
        <text
          key={i}
          x={o.x + o.w / 2}
          y={o.y - 6}
          textAnchor="middle"
          fill={ink}
          {...labelSmall}
          fontWeight={600}
        >
          {i + 1}
        </text>
      ))}

      <KeyRow x={385} y={70} dur={dur} from={0.22} to={0.32} keys={[{ label: 'Tab', w: 42 }]} />
      <g opacity={0}>
        <KeyRow x={385} y={70} dur={dur} from={0.5} to={0.6} keys={[{ label: 'Tab', w: 42 }]} />
        <FadePulse dur={dur} inFrom={0.48} inTo={0.5} outFrom={0.62} outTo={0.66} />
      </g>

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall}>
        selecciona el siguiente objeto en el orden de bordado
      </text>
    </svg>
  );
}

/* ============================================================
 * 11 · Home / End / PgDn — Navegar la secuencia de bordado
 * ============================================================ */
export function DemoSequenceNav() {
  const dur = '9s';
  const stops = [
    { at: 0.0, label: 'inicio' },
    { at: 0.35, label: 'color 2' },
    { at: 0.7, label: 'color 3' },
    { at: 1.0, label: 'fin' },
  ];
  const barX = 40;
  const barW = 280;
  return (
    <svg viewBox="0 0 500 220" width="100%" role="img" aria-label="Navegar la secuencia de bordado">
      <rect x={20} y={20} width={300} height={180} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Barra de secuencia — tres tramos con distinta intensidad de gris */}
      <rect x={barX} y={90} width={barW * 0.35} height={16} fill={ink2} />
      <rect x={barX + barW * 0.35} y={90} width={barW * 0.35} height={16} fill={gray} />
      <rect x={barX + barW * 0.7} y={90} width={barW * 0.3} height={16} fill={grayLight} />
      <rect x={barX} y={90} width={barW} height={16} fill="none" stroke={ink} strokeWidth={1} />

      {/* Marcador que salta */}
      <g>
        <line x1={barX} y1={80} x2={barX} y2={116} stroke={ink} strokeWidth={2.4}>
          <animate
            attributeName="x1"
            values={`${barX};${barX};${barX + barW * 0.35};${barX + barW * 0.35};${barX + barW};${barX + barW};${barX};${barX}`}
            keyTimes="0;0.1;0.25;0.45;0.6;0.8;0.9;1"
            dur={dur}
            repeatCount="indefinite"
          />
          <animate
            attributeName="x2"
            values={`${barX};${barX};${barX + barW * 0.35};${barX + barW * 0.35};${barX + barW};${barX + barW};${barX};${barX}`}
            keyTimes="0;0.1;0.25;0.45;0.6;0.8;0.9;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </line>
        <polygon points={`${barX - 6},76 ${barX + 6},76 ${barX},84`} fill={ink}>
          <animate
            attributeName="points"
            values={`${barX - 6},76 ${barX + 6},76 ${barX},84;${barX - 6},76 ${barX + 6},76 ${barX},84;${barX + barW * 0.35 - 6},76 ${barX + barW * 0.35 + 6},76 ${barX + barW * 0.35},84;${barX + barW * 0.35 - 6},76 ${barX + barW * 0.35 + 6},76 ${barX + barW * 0.35},84;${barX + barW - 6},76 ${barX + barW + 6},76 ${barX + barW},84;${barX + barW - 6},76 ${barX + barW + 6},76 ${barX + barW},84;${barX - 6},76 ${barX + 6},76 ${barX},84;${barX - 6},76 ${barX + 6},76 ${barX},84`}
            keyTimes="0;0.1;0.25;0.45;0.6;0.8;0.9;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </polygon>
      </g>

      {stops.map((s, i) => (
        <text
          key={i}
          x={barX + barW * s.at}
          y={135}
          textAnchor="middle"
          fill={ink}
          {...labelSmall}
        >
          {s.label}
        </text>
      ))}

      {/* Secuencia de teclas */}
      <g opacity={0}>
        <KeyRow x={355} y={40} dur={dur} from={0.12} to={0.22} keys={[{ label: 'Home', w: 52 }]} />
        <FadePulse dur={dur} inFrom={0.05} inTo={0.1} outFrom={0.22} outTo={0.24} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={40} dur={dur} from={0.28} to={0.4} keys={[{ label: 'PgDn', w: 48 }]} />
        <FadePulse dur={dur} inFrom={0.24} inTo={0.28} outFrom={0.44} outTo={0.48} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={40} dur={dur} from={0.5} to={0.6} keys={[{ label: 'End', w: 40 }]} />
        <FadePulse dur={dur} inFrom={0.48} inTo={0.5} outFrom={0.62} outTo={0.66} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={40} dur={dur} from={0.82} to={0.9} keys={[{ label: 'Home', w: 52 }]} />
        <FadePulse dur={dur} inFrom={0.8} inTo={0.82} outFrom={0.94} outTo={0.98} />
      </g>

      <text x={170} y={180} textAnchor="middle" fill={ink} {...labelSmall}>
        Home · Fin · PgDn / PgUp saltan por color
      </text>
    </svg>
  );
}

/* ============================================================
 * 12 · Ctrl+A — Seleccionar todo
 * ============================================================ */
export function DemoSelectAll() {
  const dur = '4.5s';
  const objs = [
    { x: 55, y: 55, w: 60, h: 60, fill: ink2 },
    { x: 135, y: 90, w: 70, h: 50, fill: gray },
    { x: 225, y: 55, w: 60, h: 90, fill: grayLight },
  ];
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Seleccionar todo con Ctrl+A">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {objs.map((o, i) => (
        <rect key={i} x={o.x} y={o.y} width={o.w} height={o.h} rx={4} fill={o.fill} stroke={ink} strokeWidth={0.8} />
      ))}

      {objs.map((o, i) => (
        <g key={i} opacity={0}>
          <rect
            x={o.x - 4}
            y={o.y - 4}
            width={o.w + 8}
            height={o.h + 8}
            fill="none"
            stroke={ink}
            strokeWidth={1.8}
            strokeDasharray="4 3"
          />
          <FadePulse dur={dur} inFrom={0.42} inTo={0.52} outFrom={0.88} outTo={0.94} />
        </g>
      ))}

      <KeyRow x={355} y={70} dur={dur} from={0.4} to={0.5} keys={[{ label: 'Ctrl', w: 44 }, { label: 'A' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall} opacity={0}>
        todos los objetos seleccionados a la vez
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.88} outTo={0.94} />
      </text>
    </svg>
  );
}

/* ============================================================
 * 13 · Flechas — Nudge (mover 1 px)
 * ============================================================ */
export function DemoNudge() {
  const dur = '5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Mover con las flechas del teclado">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* Retícula fina */}
      <g stroke={ink} strokeOpacity={0.08}>
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v${i}`} x1={30 + i * 20} y1={30} x2={30 + i * 20} y2={170} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1={20} y1={30 + i * 20} x2={320} y2={30 + i * 20} />
        ))}
      </g>

      <rect x={90} y={80} width={70} height={50} rx={4} fill={ink2}>
        <animate
          attributeName="x"
          values="90;90;110;110;130;130;150;150;170;170"
          keyTimes="0;0.1;0.25;0.4;0.5;0.62;0.72;0.82;0.9;1"
          dur={dur}
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="80;80;80;70;70;70;70;80;80;80"
          keyTimes="0;0.1;0.25;0.4;0.5;0.62;0.72;0.82;0.9;1"
          dur={dur}
          repeatCount="indefinite"
        />
      </rect>

      <KeyRow x={355} y={45} dur={dur} from={0.2} to={0.3} keys={[{ label: '→', w: 34 }]} />
      <g opacity={0}>
        <KeyRow x={355} y={45} dur={dur} from={0.4} to={0.5} keys={[{ label: '↑', w: 34 }]} />
        <FadePulse dur={dur} inFrom={0.38} inTo={0.4} outFrom={0.52} outTo={0.56} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={45} dur={dur} from={0.6} to={0.7} keys={[{ label: '→', w: 34 }]} />
        <FadePulse dur={dur} inFrom={0.58} inTo={0.6} outFrom={0.72} outTo={0.76} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={45} dur={dur} from={0.82} to={0.9} keys={[{ label: '↓', w: 34 }]} />
        <FadeIn dur={dur} from={0.8} to={0.82} />
      </g>

      <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall}>
        cada flecha empuja el objeto 1 px · Shift+flecha lo mueve más
      </text>
    </svg>
  );
}

/* ============================================================
 * 14 · F2/F3/F4 — Herramientas de digitizado por columna/fill
 * ============================================================ */
export function DemoDigitizingTools() {
  const dur = '9s';
  return (
    <svg viewBox="0 0 500 220" width="100%" role="img" aria-label="Herramientas de digitizado F2, F3, F4">
      <rect x={20} y={20} width={300} height={180} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      {/* F2 · Complex Turning */}
      <g opacity={0}>
        <path
          d="M 60 60 C 120 40, 200 40, 260 60 L 260 140 C 200 160, 120 160, 60 140 Z"
          fill={grayLight}
          stroke={ink}
          strokeWidth={1.4}
        />
        {Array.from({ length: 10 }).map((_, i) => {
          const t = i / 9;
          const x = 60 + t * 200;
          const yTop = 60 - Math.sin(t * Math.PI) * 12;
          const yBot = 140 + Math.sin(t * Math.PI) * 12;
          return <line key={i} x1={x} y1={yTop} x2={x} y2={yBot} stroke={ink} strokeWidth={2.4} />;
        })}
        <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          F2 · Complex Turning
        </text>
        <FadePulse dur={dur} inFrom={0.05} inTo={0.1} outFrom={0.28} outTo={0.33} />
      </g>

      {/* F3 · Complex Fill */}
      <g opacity={0}>
        <path
          d="M 55 65 L 265 55 L 275 145 L 65 155 Z"
          fill={grayLight}
          stroke={ink}
          strokeWidth={1.4}
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const y = 65 + i * 7.6;
          return <line key={i} x1={60} y1={y} x2={270} y2={y - 3} stroke={ink} strokeWidth={2.2} />;
        })}
        <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          F3 · Complex Fill (tatami)
        </text>
        <FadePulse dur={dur} inFrom={0.36} inTo={0.42} outFrom={0.6} outTo={0.66} />
      </g>

      {/* F4 · Column A */}
      <g opacity={0}>
        <path d="M 60 60 C 120 40, 200 40, 260 60" fill="none" stroke={ink} strokeWidth={1.2} strokeDasharray="4 3" />
        <path d="M 60 140 C 120 160, 200 160, 260 140" fill="none" stroke={ink} strokeWidth={1.2} strokeDasharray="4 3" />
        {Array.from({ length: 14 }).map((_, i) => {
          const t = i / 13;
          const x = 60 + t * 200;
          const yTop = 60 - Math.sin(t * Math.PI) * 12;
          const yBot = 140 + Math.sin(t * Math.PI) * 12;
          return <line key={i} x1={x} y1={yTop} x2={x + 4} y2={yBot} stroke={ink} strokeWidth={4} strokeLinecap="round" />;
        })}
        <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          F4 · Column A (satín)
        </text>
        <FadePulse dur={dur} inFrom={0.68} inTo={0.74} outFrom={0.92} outTo={0.98} />
      </g>

      <g opacity={0}>
        <KeyRow x={385} y={45} dur={dur} from={0.05} to={0.15} keys={[{ label: 'F2', w: 36 }]} />
        <FadePulse dur={dur} inFrom={0.02} inTo={0.05} outFrom={0.3} outTo={0.34} />
      </g>
      <g opacity={0}>
        <KeyRow x={385} y={45} dur={dur} from={0.36} to={0.46} keys={[{ label: 'F3', w: 36 }]} />
        <FadePulse dur={dur} inFrom={0.34} inTo={0.36} outFrom={0.62} outTo={0.66} />
      </g>
      <g opacity={0}>
        <KeyRow x={385} y={45} dur={dur} from={0.68} to={0.78} keys={[{ label: 'F4', w: 36 }]} />
        <FadePulse dur={dur} inFrom={0.66} inTo={0.68} outFrom={0.94} outTo={0.98} />
      </g>
    </svg>
  );
}

/* ============================================================
 * 15 · M — Medir distancia
 * ============================================================ */
export function DemoMeasure() {
  const dur = '5.5s';
  return (
    <svg viewBox="0 0 500 200" width="100%" role="img" aria-label="Medir distancia con M">
      <rect x={20} y={20} width={300} height={160} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      <rect x={60} y={60} width={220} height={90} rx={6} fill={grayLight} stroke={ink} strokeWidth={1.2} />

      {/* Línea de medida */}
      <g opacity={0}>
        <line x1={60} y1={105} x2={280} y2={105} stroke={ink} strokeWidth={2}>
          <animate
            attributeName="x2"
            values="60;60;280;280"
            keyTimes="0;0.3;0.6;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </line>
        <circle cx={60} cy={105} r={3.5} fill={ink} />
        <circle cx={280} cy={105} r={3.5} fill={ink}>
          <animate
            attributeName="cx"
            values="60;60;280;280"
            keyTimes="0;0.3;0.6;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </circle>
        <FadeIn dur={dur} from={0.25} to={0.3} />
      </g>

      {/* Tooltip con la medida — invertido para leer con claridad */}
      <g opacity={0}>
        <rect x={148} y={80} width={62} height={20} rx={3} fill={ink} />
        <text x={179} y={94} textAnchor="middle" fill={surface} {...labelSmall} fontWeight={600}>
          72.0 mm
        </text>
        <FadePulse dur={dur} inFrom={0.62} inTo={0.68} outFrom={0.9} outTo={0.96} />
      </g>

      <KeyRow x={385} y={70} dur={dur} from={0.2} to={0.3} keys={[{ label: 'M' }]} />

      <text x={170} y={175} textAnchor="middle" fill={ink} {...labelSmall}>
        medida punto a punto sin salir del diseño
      </text>
    </svg>
  );
}

/* ============================================================
 * 16 · Shift+I / Shift+M — Convertir a Satín / Tatami
 * ============================================================ */
export function DemoApplyStitch() {
  const dur = '8s';
  return (
    <svg viewBox="0 0 500 220" width="100%" role="img" aria-label="Aplicar satín o tatami">
      <rect x={20} y={20} width={300} height={180} rx={6} fill={surface} stroke={ink} strokeOpacity={0.25} />

      <rect x={60} y={70} width={220} height={90} rx={6} fill={grayLight} stroke={ink} strokeWidth={1.2} />

      {/* Satín */}
      <g opacity={0}>
        {Array.from({ length: 20 }).map((_, i) => {
          const x = 65 + i * 11;
          return <line key={i} x1={x} y1={72} x2={x + 3} y2={158} stroke={ink} strokeWidth={5} strokeLinecap="round" />;
        })}
        <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          Shift+I · Satín
        </text>
        <FadePulse dur={dur} inFrom={0.15} inTo={0.22} outFrom={0.45} outTo={0.5} />
      </g>

      {/* Tatami */}
      <g opacity={0}>
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 75 + i * 6.2;
          const off = (i % 3) * 8;
          return (
            <g key={i}>
              <line x1={62} y1={y} x2={278} y2={y} stroke={ink} strokeWidth={2.2} />
              {Array.from({ length: 7 }).map((_, k) => (
                <circle key={k} cx={68 + off + k * 32} cy={y} r={1.6} fill={ink} />
              ))}
            </g>
          );
        })}
        <text x={170} y={185} textAnchor="middle" fill={ink} {...labelSmall} fontWeight={600}>
          Shift+M · Tatami
        </text>
        <FadePulse dur={dur} inFrom={0.55} inTo={0.62} outFrom={0.88} outTo={0.94} />
      </g>

      <g opacity={0}>
        <KeyRow x={355} y={45} dur={dur} from={0.15} to={0.25} keys={[{ label: 'Shift', w: 48 }, { label: 'I' }]} />
        <FadePulse dur={dur} inFrom={0.1} inTo={0.15} outFrom={0.48} outTo={0.52} />
      </g>
      <g opacity={0}>
        <KeyRow x={355} y={45} dur={dur} from={0.55} to={0.65} keys={[{ label: 'Shift', w: 48 }, { label: 'M' }]} />
        <FadePulse dur={dur} inFrom={0.52} inTo={0.55} outFrom={0.9} outTo={0.94} />
      </g>
    </svg>
  );
}
