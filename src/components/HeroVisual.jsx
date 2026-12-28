
import { useEffect, useRef } from 'react';
import { Activity, Gauge, ScanLine, ShieldCheck } from 'lucide-react';

/**
 * Conceptual biomechanical preview.
 * Animated squat movement inspired by the supplied KinetiQ Pro reference.
 * The skeleton joints move continuously; background elements remain static.
 */
export default function HeroVisual() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let phase = 0;
    let animationFrame;

    const setLine = (id, x1, y1, x2, y2) => {
      const el = svg.querySelector(`#${id}`);
      if (!el) return;
      el.setAttribute('x1', x1);
      el.setAttribute('y1', y1);
      el.setAttribute('x2', x2);
      el.setAttribute('y2', y2);
    };

    const setDot = (id, x, y) => {
      const el = svg.querySelector(`#${id}`);
      if (!el) return;
      el.setAttribute('cx', x);
      el.setAttribute('cy', y);
    };

    const setPath = (id, d) => {
      const el = svg.querySelector(`#${id}`);
      if (el) el.setAttribute('d', d);
    };

    const updatePose = () => {
      const d = reducedMotion
        ? 0.62
        : (Math.sin(phase) + 1) / 2;

      const ankle = { x: 188, y: 292 };
      const knee = { x: 198 + d * 20, y: 237 + d * 18 };
      const hip = { x: 182 - d * 32, y: 187 + d * 42 };

      const shoulder = {
        x: hip.x + 8 + d * 24,
        y: hip.y - 52 + d * 14,
      };

      const head = {
        x: shoulder.x + 3 + d * 5,
        y: shoulder.y - 21,
      };

      const elbow = {
        x: shoulder.x + 28 + d * 6,
        y: shoulder.y + 18 - d * 10,
      };

      const wrist = {
        x: elbow.x + 28,
        y: elbow.y - 8 - d * 6,
      };

      // Main skeleton
      setLine('boneTorso', shoulder.x, shoulder.y, hip.x, hip.y);
      setLine('boneNeck', shoulder.x, shoulder.y, head.x, head.y + 13);
      setLine('boneUpperArm', shoulder.x, shoulder.y, elbow.x, elbow.y);
      setLine('boneForeArm', elbow.x, elbow.y, wrist.x, wrist.y);
      setLine('boneThigh', hip.x, hip.y, knee.x, knee.y);
      setLine('boneShin', knee.x, knee.y, ankle.x, ankle.y);

      // Secondary leg and arm for depth
      setPath(
        'rearLeg',
        `M ${hip.x - 8} ${hip.y}
         L ${knee.x - 17} ${knee.y - 5}
         L ${ankle.x + 34} ${ankle.y}
         L ${ankle.x + 54} ${ankle.y}`
      );

      setPath(
        'rearArm',
        `M ${shoulder.x - 5} ${shoulder.y + 2}
         L ${elbow.x + 8} ${elbow.y + 5}
         L ${wrist.x + 12} ${wrist.y + 3}`
      );

      // Head and joints
      setDot('jointHead', head.x, head.y);
      setDot('jointShoulder', shoulder.x, shoulder.y);
      setDot('jointElbow', elbow.x, elbow.y);
      setDot('jointWrist', wrist.x, wrist.y);
      setDot('jointHip', hip.x, hip.y);
      setDot('jointKnee', knee.x, knee.y);
      setDot('jointAnkle', ankle.x, ankle.y);

      // Radar rings follow hip and knee
      setDot('radarHip', hip.x, hip.y);
      setDot('radarKnee', knee.x, knee.y);

      // Moving angle arcs
      setPath(
        'hipAngleArc',
        `M ${hip.x} ${hip.y - 22}
         A 22 22 0 0 1 ${hip.x + 16 + d * 5} ${hip.y - 10}`
      );

      setPath(
        'kneeAngleArc',
        `M ${knee.x + 12} ${knee.y - 18}
         A 24 24 0 0 1 ${knee.x + 22} ${knee.y + 12}`
      );
    };

    const animate = () => {
      if (!reducedMotion) {
        phase += 0.032;
      }

      updatePose();

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none">

      {/* Ambient emerald glow */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-kinetic-accent/15 via-transparent to-kinetic-accentLight/10 blur-2xl"
        aria-hidden="true"
      />

      {/* Main viewport card */}
      <div className="relative overflow-hidden rounded-[2rem] border border-kinetic-border bg-gradient-to-b from-[#173E46]/90 to-[#0C232A]/95 p-6 shadow-glass sm:p-8">

        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-kinetic-border pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-kinetic-accent/80" />
            <span className="font-mono text-xs uppercase tracking-wider text-kinetic-muted">
              Pose Tracking Viewport
            </span>
          </div>

          <span className="rounded-full border border-kinetic-accent/25 bg-kinetic-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-kinetic-accentLight">
            Conceptual Preview
          </span>
        </div>

        {/* Animated biomechanical skeleton */}
        <div className="relative mt-4 flex items-center justify-center">
          <svg
            ref={svgRef}
            viewBox="0 0 380 340"
            className="h-auto max-h-[320px] w-full"
            role="img"
            aria-label="Animated conceptual squat movement with moving biomechanical joints"
          >
            <defs>
              <radialGradient id="twinGlow" cx="50%" cy="48%" r="45%">
                <stop offset="0%" stopColor="#77D8D0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#102D35" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="boneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A5E8E2" />
                <stop offset="100%" stopColor="#77D8D0" />
              </linearGradient>

              <filter id="jointGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static coordinate rings */}
            <circle cx="190" cy="175" r="130" fill="url(#twinGlow)" />

            <circle
              cx="190"
              cy="175"
              r="128"
              fill="none"
              stroke="rgba(165,232,226,0.12)"
              strokeDasharray="4 6"
            />

            <circle
              cx="190"
              cy="175"
              r="88"
              fill="none"
              stroke="rgba(165,232,226,0.09)"
            />

            {/* Static calibration floor */}
            <line
              x1="56"
              y1="296"
              x2="324"
              y2="296"
              stroke="rgba(165,232,226,0.25)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            {/* Static alignment guide */}
            <line
              x1="158"
              y1="52"
              x2="158"
              y2="296"
              stroke="rgba(119,216,208,0.18)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />

            {/* Animated angle arcs */}
            <path
              id="hipAngleArc"
              d="M 164 176 A 32 32 0 0 1 190 198"
              fill="none"
              stroke="#A5E8E2"
              strokeWidth="2"
              strokeDasharray="3 3"
            />

            <path
              id="kneeAngleArc"
              d="M 218 205 A 28 28 0 0 1 218 248"
              fill="none"
              stroke="#77D8D0"
              strokeWidth="2.2"
            />

            {/* Animated skeleton bones */}
            <g
              stroke="url(#boneGrad)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {/* Rear leg */}
              <path
                id="rearLeg"
                d="M150 202 L222 212 L202 292 L228 292"
                stroke="#77D8D0"
                strokeOpacity="0.4"
                strokeWidth="3.2"
              />

              {/* Rear arm */}
              <path
                id="rearArm"
                d="M196 116 L248 134 L274 128"
                stroke="#77D8D0"
                strokeOpacity="0.4"
                strokeWidth="3"
              />

              {/* Main torso */}
              <line id="boneTorso" x1="196" y1="114" x2="158" y2="202" />

              {/* Neck */}
              <line id="boneNeck" x1="196" y1="114" x2="210" y2="86" />

              {/* Front arm */}
              <line id="boneUpperArm" x1="196" y1="114" x2="246" y2="132" />
              <line id="boneForeArm" x1="246" y1="132" x2="286" y2="124" />

              {/* Front leg */}
              <line id="boneThigh" x1="158" y1="202" x2="238" y2="220" />
              <line id="boneShin" x1="238" y1="220" x2="188" y2="292" />
            </g>

            {/* Head */}
            <circle
              id="jointHead"
              cx="215"
              cy="76"
              r="16"
              fill="#173E46"
              stroke="#A5E8E2"
              strokeWidth="2.5"
              filter="url(#jointGlow)"
            />

            {/* Pulsing hip radar */}
            <circle
              id="radarHip"
              cx="158"
              cy="202"
              r="10"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.5"
              className="animate-ping"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />

            {/* Pulsing knee radar */}
            <circle
              id="radarKnee"
              cx="238"
              cy="220"
              r="10"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.5"
              style={{
                animation: 'pulseRing 2.1s ease-out infinite',
                transformBox: 'fill-box',
                transformOrigin: 'center',
              }}
            />

            {/* Landmark joints */}
            <g filter="url(#jointGlow)">
              <circle id="jointShoulder" cx="196" cy="114" r="5.5" fill="#A5E8E2" stroke="#102D35" strokeWidth="2" />
              <circle id="jointElbow" cx="246" cy="132" r="4.5" fill="#34D399" stroke="#102D35" strokeWidth="1.5" />
              <circle id="jointWrist" cx="286" cy="124" r="4" fill="#38BDF8" />
              <circle id="jointHip" cx="158" cy="202" r="6" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle id="jointKnee" cx="238" cy="220" r="6" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle id="jointAnkle" cx="188" cy="292" r="5" fill="#A5E8E2" stroke="#102D35" strokeWidth="1.5" />
            </g>

            {/* Angle annotations */}
            <g className="font-mono">
              <rect
                x="94"
                y="164"
                width="66"
                height="22"
                rx="6"
                fill="#102D35"
                fillOpacity="0.88"
                stroke="#77D8D0"
                strokeOpacity="0.4"
              />
              <text
                x="127"
                y="179"
                textAnchor="middle"
                fill="#A5E8E2"
                fontSize="10"
              >
                HIP θ
              </text>

              <rect
                x="252"
                y="209"
                width="72"
                height="22"
                rx="6"
                fill="#102D35"
                fillOpacity="0.88"
                stroke="#77D8D0"
                strokeOpacity="0.4"
              />
              <text
                x="288"
                y="224"
                textAnchor="middle"
                fill="#A5E8E2"
                fontSize="10"
              >
                KNEE θ
              </text>

              <rect
                x="76"
                y="88"
                width="90"
                height="22"
                rx="6"
                fill="#102D35"
                fillOpacity="0.88"
                stroke="#77D8D0"
                strokeOpacity="0.3"
              />
              <text
                x="121"
                y="103"
                textAnchor="middle"
                fill="#B6C9CC"
                fontSize="9.5"
              >
                BACK TILT °
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom capability strip */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-kinetic-border pt-4">
          {[
            { label: 'Landmarks', value: '33 pts' },
            { label: 'Angles', value: 'atan2' },
            { label: 'Audio Cues', value: '3–5s cd' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-center"
            >
              <p className="font-mono text-sm font-semibold text-kinetic-accentLight">
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] text-kinetic-muted">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating feature indicators */}
      <div className="absolute -left-8 top-14 hidden animate-float-slow items-center gap-2.5 rounded-2xl border border-kinetic-border bg-[#173E46]/92 px-3.5 py-2.5 shadow-glass backdrop-blur-md sm:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-kinetic-accent/15 text-kinetic-accent">
          <ScanLine className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-semibold text-kinetic-text">Pose Detection</p>
          <p className="text-[11px] text-kinetic-muted">MediaPipe 33-point</p>
        </div>
      </div>

      <div className="absolute -right-6 bottom-24 hidden animate-float-delayed items-center gap-2.5 rounded-2xl border border-kinetic-border bg-[#173E46]/92 px-3.5 py-2.5 shadow-glass backdrop-blur-md sm:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-kinetic-accent/15 text-kinetic-accent">
          <Gauge className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-semibold text-kinetic-text">Velocity Tracking</p>
          <p className="text-[11px] text-kinetic-muted">Eccentric & concentric</p>
        </div>
      </div>

      <div className="absolute -left-4 bottom-6 hidden animate-float-slow items-center gap-2 rounded-full border border-kinetic-accent/25 bg-[#102D35]/95 px-3.5 py-1.5 shadow-soft backdrop-blur-md md:flex">
        <ShieldCheck className="h-3.5 w-3.5 text-kinetic-accent" />
        <span className="text-[11px] font-medium text-kinetic-text/90">
          On-device browser tracking
        </span>
      </div>

      <div className="absolute -top-4 right-4 hidden items-center gap-1.5 rounded-full border border-kinetic-border bg-[#173E46]/95 px-3 py-1.5 shadow-soft md:flex">
        <Activity className="h-3.5 w-3.5 text-kinetic-accent" />
        <span className="text-[11px] font-medium text-kinetic-muted">
          Real-time canvas overlay
        </span>
      </div>
    </div>
  );
}
