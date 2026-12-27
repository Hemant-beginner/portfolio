import { useEffect, useState, type ReactNode } from "react";

/*
 * Cinematic stage (v2.0.0).
 *
 * One full-bleed scene per chapter, drawn in code: a lit horizon, a floor in
 * perspective, drifting dust and one bold motif per chapter. Each beat is a
 * layer of that scene, so the composition changes with the subtitle line.
 * No likeness, no 3D, no photo: abstract and typographic only, per the
 * cinematic spec. Palette comes from CSS custom properties per chapter.
 */

type Point = [number, number, number, number];

const DUST: Point[] = [
  [140, 210, 1.8, 0.35],
  [260, 130, 1.2, 0.22],
  [380, 300, 2.2, 0.3],
  [500, 160, 1.4, 0.2],
  [610, 260, 1.8, 0.26],
  [720, 120, 1.1, 0.18],
  [840, 320, 2.4, 0.24],
  [960, 180, 1.5, 0.3],
  [1060, 280, 1.2, 0.2],
  [180, 480, 1.6, 0.18],
  [320, 560, 2, 0.16],
  [1040, 520, 1.8, 0.16],
  [900, 620, 1.3, 0.14],
  [460, 640, 2.2, 0.12]
];

function dustMotes() {
  return DUST.map(([x, y, r, o], index) => (
    <circle
      key={index}
      className="story__mote"
      cx={x}
      cy={y}
      r={r}
      fill="var(--scene-ink)"
      opacity={o}
      style={{ animationDelay: `${index * -1.7}s`, animationDuration: `${16 + (index % 5) * 4}s` }}
    />
  ));
}

/** A door frame with a handle; used by chapter 1. */
function doorFrame(x: number, y: number, w: number, h: number, opacity = 0.5) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} rx={3} />
      <line x1={x + w / 2} y1={y + 8} x2={x + w / 2} y2={y + h - 8} opacity={0.3} />
      <circle cx={x + w / 2 + (w > 200 ? 22 : 12)} cy={y + h / 2} r={3} fill="currentColor" stroke="none" opacity={0.7} />
    </g>
  );
}

/** Receding rows of bench marks; used by chapter 4. */
function benchRow(y: number, width: number, opacity: number, offset = 0) {
  return (
    <g opacity={opacity} transform={`translate(${offset}, 0)`}>
      <line x1={600 - width / 2} y1={y} x2={600 + width / 2} y2={y} />
      <line x1={600 - width / 2} y1={y + 18} x2={600 + width / 2} y2={y + 18} opacity={0.6} />
    </g>
  );
}

const RAIN: Point[] = [
  [250, 120, 40, 0.5],
  [330, 180, 60, 0.35],
  [410, 90, 50, 0.45],
  [500, 220, 70, 0.3],
  [590, 140, 40, 0.5],
  [680, 200, 60, 0.35],
  [770, 100, 50, 0.4],
  [860, 230, 70, 0.3],
  [950, 150, 40, 0.45]
];

function rainLines() {
  return RAIN.map(([x, y, len, o], index) => (
    <line
      key={index}
      className="story__rain"
      x1={x}
      y1={y}
      x2={x - 14}
      y2={y + len}
      opacity={o}
      style={{ animationDelay: `${index * -0.9}s`, animationDuration: `${5 + (index % 4)}s` }}
    />
  ));
}

export function SceneBackdrop({ chapterId }: { chapterId: number }) {
  const horizon = chapterId === 7 ? 470 : 560;
  const glowX = chapterId === 7 ? 760 : 600;
  const glowY = chapterId === 7 ? 330 : 390;
  return (
    <g className="story__backdrop">
      <rect width={1200} height={800} fill="url(#sceneSky)" />
      <ellipse cx={glowX} cy={glowY} rx={720} ry={430} fill="url(#sceneAurora)" />
      <ellipse cx={glowX} cy={glowY + 40} rx={340} ry={220} fill="url(#sceneAurora)" opacity={0.8} />
      <line x1={0} y1={horizon} x2={1200} y2={horizon} stroke="var(--scene-ink)" strokeWidth={1} opacity={0.16} />

      {/* Floor in perspective: every line runs to the vanishing point. */}
      <g stroke="var(--scene-ink)" strokeWidth={1} opacity={0.14}>
        {[0, 120, 240, 360, 480, 720, 840, 960, 1080, 1200].map((x) => (
          <line key={x} x1={600} y1={horizon} x2={x} y2={800} />
        ))}
        {[600, 650, 706, 770, 800].map((y) => (
          <line key={y} x1={0} y1={y} x2={1200} y2={y} opacity={Math.min(1, (y - horizon) / 200)} />
        ))}
      </g>

      <g fill="none" stroke="var(--scene-ink)" strokeWidth={1.2}>
        {dustMotes()}
      </g>
    </g>
  );
}

function chapterLayers(chapterId: number): ReactNode[] {
  switch (chapterId) {
    case 1: // Beginnings: doors receding, one opening.
      return [
        <g key="a" className="story__motif">
          {doorFrame(420, 150, 360, 470, 0.35)}
          {doorFrame(470, 205, 260, 360, 0.55)}
          {doorFrame(520, 260, 160, 250, 0.9)}
        </g>,
        <g key="b" className="story__motif">
          {doorFrame(420, 150, 360, 470, 0.3)}
          {doorFrame(470, 205, 260, 360, 0.45)}
          {doorFrame(520, 260, 160, 250, 0.8)}
          <rect x={545} y={300} width={110} height={150} fill="var(--scene-glow)" opacity={0.5} filter="url(#sceneGlow)" />
        </g>,
        <g key="c" className="story__motif">
          {doorFrame(420, 150, 360, 470, 0.28)}
          {doorFrame(470, 205, 260, 360, 0.4)}
          {doorFrame(520, 260, 160, 250, 0.9)}
          <path d="M600 690 C 600 600, 590 520, 600 510" strokeDasharray="3 12" opacity={0.6} />
        </g>,
        <g key="d" className="story__motif">
          <path d="M520 510 L680 510 L760 690 L440 690 Z" fill="url(#sceneBeam)" stroke="none" opacity={0.7} />
          <rect x={520} y={260} width={160} height={250} opacity={0.9} />
          <line x1={520} y1={260} x2={680} y2={260} opacity={0.6} />
          <line x1={440} y1={690} x2={760} y2={690} opacity={0.4} />
        </g>
      ];

    case 2: // The First Pull: a cursor on an empty line.
      return [
        <g key="a" className="story__motif">
          <line x1={240} y1={430} x2={960} y2={430} opacity={0.4} />
          <rect className="story__cursor" x={650} y={370} width={16} height={120} fill="currentColor" stroke="none" opacity={0.95} />
        </g>,
        <g key="b" className="story__motif">
          <line x1={240} y1={430} x2={960} y2={430} opacity={0.3} />
          <path d="M390 330 L320 430 L390 530" opacity={0.6} strokeWidth={3} />
          <path d="M810 330 L880 430 L810 530" opacity={0.6} strokeWidth={3} />
          <rect className="story__cursor" x={650} y={370} width={16} height={120} fill="currentColor" stroke="none" opacity={0.95} />
        </g>,
        <g key="c" className="story__motif">
          <g opacity={0.5}>
            <line x1={330} y1={260} x2={870} y2={260} />
            <line x1={330} y1={430} x2={870} y2={430} />
            <line x1={330} y1={600} x2={870} y2={600} />
            <line x1={330} y1={260} x2={330} y2={600} />
            <line x1={600} y1={260} x2={600} y2={600} />
            <line x1={870} y1={260} x2={870} y2={600} />
            <circle cx={330} cy={260} r={5} fill="currentColor" stroke="none" />
            <circle cx={870} cy={430} r={5} fill="currentColor" stroke="none" />
            <circle cx={600} cy={600} r={5} fill="currentColor" stroke="none" />
          </g>
        </g>,
        <g key="d" className="story__motif">
          <line x1={240} y1={430} x2={720} y2={430} opacity={0.8} strokeWidth={2} />
          <rect className="story__cursor" x={730} y={370} width={16} height={120} fill="currentColor" stroke="none" opacity={0.95} />
        </g>
      ];

    case 3: // The Court: lines in perspective around the type.
      return [
        <g key="a" className="story__motif">
          <path d="M170 660 L1030 660 L830 420 L370 420 Z" opacity={0.55} />
          <line x1={600} y1={420} x2={600} y2={660} opacity={0.45} />
          <ellipse cx={600} cy={550} rx={130} ry={42} opacity={0.5} />
        </g>,
        <g key="b" className="story__motif">
          <path d="M170 660 L1030 660 L830 420 L370 420 Z" opacity={0.4} />
          <path d="M440 420 A 160 110 0 0 0 760 420" opacity={0.6} />
          <line x1={540} y1={250} x2={660} y2={250} opacity={0.8} strokeWidth={2} />
          <rect x={565} y={250} width={70} height={52} opacity={0.5} />
          <ellipse cx={600} cy={302} rx={26} ry={6} opacity={0.7} />
        </g>,
        <g key="c" className="story__motif">
          <path d="M170 660 L1030 660 L830 420 L370 420 Z" opacity={0.4} />
          <circle cx={600} cy={540} r={54} opacity={0.8} />
          <path d="M546 540 A 54 54 0 0 0 654 540" opacity={0.5} />
          <path d="M600 486 A 54 54 0 0 0 600 594" opacity={0.45} />
          <line x1={600} y1={420} x2={600} y2={660} opacity={0.25} />
        </g>,
        <g key="d" className="story__motif">
          <rect x={450} y={480} width={300} height={180} opacity={0.55} />
          <ellipse cx={600} cy={480} rx={90} ry={26} opacity={0.5} />
          <path d="M360 420 A 240 150 0 0 1 840 420" opacity={0.35} />
        </g>
      ];

    case 4: // Leading: bench marks, one steps forward.
      return [
        <g key="a" className="story__motif">
          {benchRow(300, 520, 0.3)}
          {benchRow(350, 440, 0.35)}
          {benchRow(400, 360, 0.4)}
        </g>,
        <g key="b" className="story__motif">
          {benchRow(300, 520, 0.25)}
          {benchRow(350, 440, 0.3)}
          <g className="story__step"><line x1={420} y1={400} x2={780} y2={400} strokeWidth={3} opacity={0.95} /></g>
          <line x1={420} y1={418} x2={780} y2={418} opacity={0.4} />
        </g>,
        <g key="c" className="story__motif">
          {benchRow(320, 560, 0.22)}
          <g className="story__step"><line x1={390} y1={380} x2={810} y2={380} strokeWidth={3} opacity={0.95} /></g>
          <path d="M390 500 H810" strokeDasharray="2 10" opacity={0.5} />
        </g>,
        <g key="d" className="story__motif">
          <line x1={420} y1={420} x2={780} y2={420} strokeWidth={3} opacity={0.95} />
          <line x1={420} y1={440} x2={780} y2={440} opacity={0.35} />
          <path d="M500 640 V 460 H700 V 640" opacity={0.45} />
        </g>
      ];

    case 5: // The Cost: type tightening, numbers holding steady.
      return [
        <g key="a" className="story__motif">
          {[300, 330, 360, 390, 420].map((y, i) => (
            <line key={y} x1={380 - i * 10} y1={y} x2={820 + i * 10} y2={y} opacity={0.4 + i * 0.08} />
          ))}
        </g>,
        <g key="b" className="story__motif">
          {[320, 350, 380, 410].map((y, i) => (
            <line key={y} x1={430 - i * 10} y1={y} x2={770 + i * 10} y2={y} opacity={0.45 + i * 0.1} />
          ))}
          <text className="story__ledger-large" x={600} y={560} textAnchor="middle" fill="currentColor" stroke="none">76.4</text>
        </g>,
        <g key="c" className="story__motif">
          {[330, 360, 390].map((y, i) => (
            <line key={y} x1={460 - i * 8} y1={y} x2={740 + i * 8} y2={y} opacity={0.55 + i * 0.1} />
          ))}
          <text className="story__ledger-large" x={600} y={540} textAnchor="middle" fill="currentColor" stroke="none">90</text>
          <text className="story__ledger-label" x={600} y={590} textAnchor="middle" fill="currentColor" stroke="none">percentile</text>
        </g>,
        <g key="d" className="story__motif">
          <line x1={380} y1={400} x2={820} y2={400} opacity={0.8} strokeWidth={2} />
          <line x1={380} y1={430} x2={820} y2={430} opacity={0.25} />
        </g>
      ];

    case 6: // The Setback: a line breaks, rain on a window.
      return [
        <g key="a" className="story__motif">
          <path d="M220 400 H540 L580 440 H980" opacity={0.9} strokeWidth={2} />
        </g>,
        <g key="b" className="story__motif">
          <rect x={300} y={170} width={600} height={460} rx={4} opacity={0.3} />
          <line x1={600} y1={170} x2={600} y2={630} opacity={0.25} />
          <line x1={300} y1={400} x2={900} y2={400} opacity={0.2} />
          {rainLines()}
        </g>,
        <g key="c" className="story__motif">
          <rect x={300} y={170} width={600} height={460} rx={4} opacity={0.25} />
          <path d="M220 400 H500 L520 380 L545 460 L575 350 L600 430 H980" opacity={0.9} strokeWidth={2} />
          {rainLines()}
        </g>,
        <g key="d" className="story__motif">
          <path d="M220 430 H470 L500 400 L530 470 L560 390 L590 450 H980" opacity={0.75} strokeWidth={2} />
          <line x1={220} y1={505} x2={980} y2={505} opacity={0.3} />
        </g>
      ];

    case 7: // The Gap Year: one warm circle of lamplight.
      return [
        <g key="a" className="story__motif">
          <circle className="story__breathe" cx={600} cy={360} r={190} fill="var(--scene-glow)" opacity={0.18} filter="url(#sceneGlow)" stroke="none" />
          <circle cx={600} cy={360} r={120} opacity={0.7} />
        </g>,
        <g key="b" className="story__motif">
          <circle className="story__breathe" cx={600} cy={360} r={190} fill="var(--scene-glow)" opacity={0.2} filter="url(#sceneGlow)" stroke="none" />
          <path d="M540 290 L620 230 L700 290 Z" opacity={0.8} />
          <line x1={620} y1={290} x2={620} y2={500} opacity={0.6} />
          <ellipse cx={620} cy={510} rx={150} ry={26} fill="var(--scene-glow)" opacity={0.22} stroke="none" />
        </g>,
        <g key="c" className="story__motif">
          <circle className="story__breathe" cx={600} cy={360} r={210} fill="var(--scene-glow)" opacity={0.16} filter="url(#sceneGlow)" stroke="none" />
          <path d="M600 520 V 380 H 720" opacity={0.6} strokeDasharray="4 10" />
          <circle cx={720} cy={380} r={8} fill="currentColor" stroke="none" opacity={0.9} />
        </g>,
        <g key="d" className="story__motif">
          <circle className="story__breathe" cx={600} cy={380} r={230} fill="var(--scene-glow)" opacity={0.22} filter="url(#sceneGlow)" stroke="none" />
          <circle cx={600} cy={380} r={70} opacity={0.8} />
        </g>
      ];

    case 8: // The Scoreboard: a ledger, not a trophy.
      return [
        <g key="a" className="story__motif">
          <g opacity={0.35}>
            {[260, 320, 380, 440, 500].map((y) => (
              <line key={y} x1={320} y1={y} x2={880} y2={y} />
            ))}
            {[320, 460, 600, 740, 880].map((x) => (
              <line key={x} x1={x} y1={260} x2={x} y2={500} />
            ))}
          </g>
        </g>,
        <g key="b" className="story__motif">
          <g opacity={0.3}>
            {[260, 320, 380, 440, 500].map((y) => <line key={y} x1={320} y1={y} x2={880} y2={y} />)}
          </g>
          <text className="story__ledger-large" x={760} y={370} textAnchor="end" fill="currentColor" stroke="none" opacity={0.9}>1340</text>
        </g>,
        <g key="c" className="story__motif">
          <g opacity={0.3}>
            {[260, 320, 380, 440, 500].map((y) => <line key={y} x1={320} y1={y} x2={880} y2={y} />)}
          </g>
          <text className="story__ledger-large" x={760} y={350} textAnchor="end" fill="currentColor" stroke="none" opacity={0.9}>1340</text>
          <text className="story__ledger" x={760} y={410} textAnchor="end" fill="currentColor" stroke="none" opacity={0.65}>760</text>
          <text className="story__ledger" x={760} y={460} textAnchor="end" fill="currentColor" stroke="none" opacity={0.65}>580</text>
        </g>,
        <g key="d" className="story__motif">
          <rect x={320} y={320} width={560} height={60} fill="currentColor" opacity={0.08} stroke="none" />
          <text className="story__ledger-large" x={760} y={370} textAnchor="end" fill="currentColor" stroke="none">1340</text>
          <line x1={320} y1={380} x2={880} y2={380} opacity={0.5} />
        </g>
      ];

    case 9: // Building Again: modules assembling into a grid.
      return [
        <g key="a" className="story__motif">
          <g opacity={0.3}>
            {[360, 460, 560, 660].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={640} />)}
            {[300, 400, 500, 600].map((y) => <line key={y} x1={260} y1={y} x2={860} y2={y} />)}
          </g>
        </g>,
        <g key="b" className="story__motif">
          <rect className="story__assemble" x={380} y={320} width={120} height={90} opacity={0.8} />
          <rect className="story__assemble" x={520} y={430} width={90} height={90} opacity={0.6} />
          <g opacity={0.2}>
            {[360, 460, 560, 660].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={640} />)}
            {[300, 400, 500, 600].map((y) => <line key={y} x1={260} y1={y} x2={860} y2={y} />)}
          </g>
        </g>,
        <g key="c" className="story__motif">
          <rect className="story__assemble" x={380} y={320} width={120} height={90} opacity={0.8} />
          <rect className="story__assemble" x={520} y={430} width={90} height={90} opacity={0.6} />
          <rect className="story__assemble" x={640} y={320} width={90} height={90} opacity={0.7} />
          <line x1={500} y1={365} x2={520} y2={430} opacity={0.4} />
          <line x1={610} y1={475} x2={640} y2={410} opacity={0.4} />
        </g>,
        <g key="d" className="story__motif">
          <rect x={380} y={320} width={350} height={200} opacity={0.35} />
          <rect x={410} y={350} width={120} height={80} fill="currentColor" opacity={0.12} stroke="none" />
          <rect x={560} y={350} width={140} height={80} fill="currentColor" opacity={0.08} stroke="none" />
        </g>
      ];

    case 10: // Ascend: three lights for three commitments.
      return [
        <g key="a" className="story__motif">
          <rect className="story__light" x={420} y={250} width={16} height={280} fill="currentColor" stroke="none" opacity={0.55} />
          <rect className="story__light" x={592} y={180} width={16} height={350} fill="currentColor" stroke="none" opacity={0.75} />
          <rect className="story__light" x={764} y={250} width={16} height={280} fill="currentColor" stroke="none" opacity={0.55} />
        </g>,
        <g key="b" className="story__motif">
          <path d="M420 250 L360 600 L480 600 Z" fill="url(#sceneBeam)" stroke="none" opacity={0.35} />
          <path d="M600 180 L520 620 L680 620 Z" fill="url(#sceneBeam)" stroke="none" opacity={0.4} />
          <path d="M780 250 L720 600 L840 600 Z" fill="url(#sceneBeam)" stroke="none" opacity={0.3} />
          <rect className="story__light" x={420} y={250} width={16} height={280} fill="currentColor" stroke="none" opacity={0.55} />
          <rect className="story__light" x={592} y={180} width={16} height={350} fill="currentColor" stroke="none" opacity={0.75} />
          <rect className="story__light" x={764} y={250} width={16} height={280} fill="currentColor" stroke="none" opacity={0.55} />
        </g>,
        <g key="c" className="story__motif">
          <circle cx={600} cy={170} r={90} fill="var(--scene-glow)" opacity={0.2} filter="url(#sceneGlow)" stroke="none" />
          <rect className="story__light" x={592} y={140} width={16} height={390} fill="currentColor" stroke="none" opacity={0.85} />
          <line x1={480} y1={560} x2={720} y2={560} opacity={0.5} />
          <path d="M480 590 A 120 40 0 0 1 720 590" opacity={0.5} />
        </g>,
        <g key="d" className="story__motif">
          <line x1={360} y1={620} x2={840} y2={620} opacity={0.5} />
          <path d="M420 620 V 300" opacity={0.4} />
          <path d="M600 620 V 220" opacity={0.5} />
          <path d="M780 620 V 300" opacity={0.4} />
        </g>
      ];

    case 11: // Still Becoming: an open frame, nothing inside yet.
      return [
        <g key="a" className="story__motif">
          <path d="M380 220 V 620 H 860" opacity={0.7} strokeWidth={2} />
          <path d="M380 220 H 620" opacity={0.4} />
        </g>,
        <g key="b" className="story__motif">
          <path d="M380 220 V 620 H 860" opacity={0.6} strokeWidth={2} />
          <circle className="story__breathe" cx={620} cy={420} r={150} fill="var(--scene-glow)" opacity={0.18} filter="url(#sceneGlow)" stroke="none" />
          <circle cx={620} cy={420} r={100} opacity={0.45} />
        </g>,
        <g key="c" className="story__motif">
          <path d="M380 220 V 620 H 860 V 220" opacity={0.5} strokeWidth={2} />
          <circle className="story__breathe" cx={620} cy={420} r={180} fill="var(--scene-glow)" opacity={0.16} filter="url(#sceneGlow)" stroke="none" />
          <line x1={620} y1={220} x2={620} y2={620} opacity={0.25} />
        </g>,
        <g key="d" className="story__motif">
          <path d="M380 220 V 620 H 860" opacity={0.8} strokeWidth={2} />
          <circle className="story__breathe" cx={620} cy={420} r={220} fill="var(--scene-glow)" opacity={0.22} filter="url(#sceneGlow)" stroke="none" />
          <circle cx={620} cy={420} r={60} opacity={0.6} />
        </g>
      ];

    default:
      return [];
  }
}

export default function ChapterVisual({ chapterId, beat }: { chapterId: number; beat: number }) {
  const layers = chapterLayers(chapterId);
  const active = layers.length ? beat % layers.length : 0;
  const [portrait, setPortrait] = useState(() => window.innerHeight > window.innerWidth);

  useEffect(() => {
    const query = window.matchMedia("(max-aspect-ratio: 1/1)");
    const update = () => setPortrait(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <svg
      className="story__stage-svg"
      viewBox={portrait ? "360 0 480 800" : "0 0 1200 800"}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sceneSky" cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="var(--scene-glow)" stopOpacity={0.5} />
          <stop offset="45%" stopColor="var(--scene-b)" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#050807" stopOpacity={1} />
        </radialGradient>
        <radialGradient id="sceneAurora" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--scene-glow)" stopOpacity={0.55} />
          <stop offset="60%" stopColor="var(--scene-a)" stopOpacity={0.22} />
          <stop offset="100%" stopColor="var(--scene-b)" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="sceneBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--scene-glow)" stopOpacity={0.5} />
          <stop offset="100%" stopColor="var(--scene-glow)" stopOpacity={0} />
        </linearGradient>
        <filter id="sceneGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation={12} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <SceneBackdrop chapterId={chapterId} />

      <g transform="translate(600 400) scale(1.35) translate(-600 -400)">
        <g className="story__camera">
          <g
            className="story__camera-beat"
            style={{ transform: `scale(${1 + active * 0.015}) translateY(${active * -8}px)` }}
          >
            {layers.map((layer, index) => (
              <g key={index} className={`story__layer${index === active ? " is-active" : ""}`}>
                {layer}
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
