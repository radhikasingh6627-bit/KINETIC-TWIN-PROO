
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Gauge,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Logo from '../components/Logo';
import { EXERCISES } from '../utils/exercises';

const WHY_POINTS = [
  {
    icon: Camera,
    title: 'Zero Extra Hardware',
    description:
      'Runs right inside your browser using a standard laptop or desktop webcam — no wearables, smart mirrors, or depth sensors required.',
  },
  {
    icon: Cpu,
    title: 'On-Device Computer Vision',
    description:
      'MediaPipe Pose tracks 33 body landmarks locally in the browser so raw video stays private on your device while joint angles update in real time.',
  },
  {
    icon: Gauge,
    title: 'Velocity & Tempo Awareness',
    description:
      'Monitor eccentric and concentric movement phases alongside estimated repetition velocity to recognize fatigue trends objectively.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest, Transparent Metrics',
    description:
      'No invented benchmarks or medical claims. Risk indicators and alerts are clearly presented as application-level coaching estimates.',
  },
];

const SMART_FEATURES = [
  {
    icon: Activity,
    title: '33-Landmark Skeleton Overlay',
    description:
      'Crisp HTML5 Canvas overlay renders tracked limbs, torso alignment, and primary joint angles computed with Math.atan2.',
  },
  {
    icon: Clock,
    title: 'Automatic Rep & Phase Counting',
    description:
      'State-machine tracking separates eccentric (lowering) and concentric (lifting) phases for structured repetition records.',
  },
  {
    icon: Volume2,
    title: 'Voice & Buzzer Feedback',
    description:
      'Web Speech API voice cues and Web Audio API tone alerts with a configurable 3–5 second cooldown to prevent alert fatigue.',
  },
  {
    icon: BarChart3,
    title: 'Session Velocity Analytics',
    description:
      'Backend-calculated average velocity, velocity drop percentage, risk level classification, and one-line session summaries.',
  },
  {
    icon: Bot,
    title: 'Kinetic AI Coach Workspace',
    description:
      'Dedicated chat interface with structured service layer ready to connect to a secure backend AI endpoint when available.',
  },
  {
    icon: ShieldAlert,
    title: 'Posture Condition Alerts',
    description:
      'Flags estimated back tilt, knee valgus proxy, and fatigue drop conditions per repetition for post-session review.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select a Supported Exercise',
    description:
      'Choose Squat, Push-up, Deadlift, or Bicep Curl. Camera positioning tips guide setup.',
  },
  {
    step: '02',
    title: 'Start On-Device Camera Tracking',
    description:
      'Grant webcam permission to load MediaPipe Pose. Your live skeleton overlay and joint-angle callouts appear on canvas.',
  },
  {
    step: '03',
    title: 'Train with Real-Time Cues',
    description:
      'Each repetition tracks depth, torso lean, phase duration, and estimated velocity with cooldown-protected audio alerts.',
  },
  {
    step: '04',
    title: 'Save & Inspect Backend Reports',
    description:
      'Submit structured rep data and explore calculated analytics, history, and detailed reports.',
  },
];

const SAMPLE_REVIEWS = [
  {
    label: 'Sample UI Testimonial',
    quote:
      '"Placeholder preview quote illustrating how an athlete might reflect on seeing real-time knee angle cues during solo training."',
    author: 'Demo Persona A',
    role: 'Illustrative Sample Entry',
  },
  {
    label: 'Sample UI Testimonial',
    quote:
      '"Placeholder preview quote demonstrating how velocity-drop charts help visualize session pacing across multiple sets."',
    author: 'Demo Persona B',
    role: 'Illustrative Sample Entry',
  },
  {
    label: 'Sample UI Testimonial',
    quote:
      '"Placeholder preview quote showing how structured post-session reports organize alerts without cluttering the live view."',
    author: 'Demo Persona C',
    role: 'Illustrative Sample Entry',
  },
];

const FAQS = [
  {
    q: 'Does KinetiQ Pro upload or store my webcam video?',
    a: 'No. Pose detection runs directly inside your browser via MediaPipe PoseLandmarker. Only structured numeric repetition metrics (angles, durations, velocity, alerts) are sent when you explicitly save a session to the backend API.',
  },
  {
    q: 'Are posture alerts and risk scores medically validated?',
    a: 'No. All angles, knee-tracking ratios, velocity estimates, and risk scores (low, moderate, high) are application-level heuristics based on 2D webcam landmarks. They are informational training feedback and not medical diagnoses or injury assessments.',
  },
  {
    q: 'Which exercises are supported?',
    a: 'KinetiQ Pro currently supports squat, push-up, deadlift, and bicep curl.',
  },
  {
    q: 'Is the Kinetic AI Coach live?',
    a: 'Yes! Kinetic AI Coach is live in both English and Hinglish, and can review exercise technique, movement velocity, fatigue trends, and your saved workout history.',
  },
  {
    q: 'Do I need to create an account or log in?',
    a: 'No. Your workout history is automatically isolated to your device using a private anonymous device identifier stored locally in your browser.',
  },
];

const LIGHT_SECTION = 'bg-[#F0FDF4] text-[#06100D]';
const LIGHT_HEADING = 'text-[#06100D]';
const LIGHT_BODY = 'text-[#456456]';
const LIGHT_BADGE =
  'inline-flex items-center rounded-full border border-emerald-800/15 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800';
const LIGHT_CARD =
  'rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-cardLight transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-glow';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-kinetic-bg text-kinetic-text">
      <Navbar />
      <Hero />

      {/* 1. Why KinetiQ Pro - LIGHT */}
      <section
        id="product"
        className={`relative overflow-hidden py-20 sm:py-24 ${LIGHT_SECTION}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-light-grid bg-[size:48px_48px] opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className={LIGHT_BADGE}>Why KinetiQ Pro?</span>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${LIGHT_HEADING}`}>
              Precision movement intelligence without clinic-grade complexity.
            </h2>
            <p className={`mt-4 text-base leading-relaxed ${LIGHT_BODY}`}>
              Built for focused solo training, KinetiQ Pro combines browser-native computer
              vision with structured backend workout analytics.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_POINTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className={LIGHT_CARD}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-600/20 bg-emerald-100 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={`mt-5 text-base font-bold ${LIGHT_HEADING}`}>{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${LIGHT_BODY}`}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Smart AI Features - DARK */}
      <section id="features" className="bg-kinetic-bg py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="surface-badge">Smart AI Features</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-kinetic-text sm:text-4xl">
                Every core system engineered for real-time coaching.
              </h2>
            </div>
            <Link to="/app" className="btn-secondary-dark self-start md:self-auto">
              Launch Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SMART_FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-kinetic-border bg-kinetic-card/75 p-6 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-kinetic-accent/50 hover:bg-kinetic-cardHover"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-kinetic-accent/25 bg-kinetic-accent/15 text-kinetic-accentLight">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-bold text-kinetic-text">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-kinetic-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works - LIGHT */}
      <section
        id="how-it-works"
        className={`relative overflow-hidden py-20 sm:py-24 ${LIGHT_SECTION}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-light-grid bg-[size:48px_48px] opacity-50" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className={LIGHT_BADGE}>How It Works</span>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${LIGHT_HEADING}`}>
              From webcam frame to structured session report.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-cardLight transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-glow"
              >
                <span className="font-mono text-2xl font-bold text-emerald-700">
                  {item.step}
                </span>
                <h3 className={`mt-4 text-base font-bold ${LIGHT_HEADING}`}>{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${LIGHT_BODY}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Supported Exercises - DARK */}
      <section className="border-y border-kinetic-border bg-kinetic-bg py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="surface-badge">Supported Exercises</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-kinetic-text sm:text-4xl">
              Track your core strength movements.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-kinetic-muted">
              Every supported movement tracks joint depth, tempo, posture alignment, and velocity trends.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXERCISES.map((ex) => (
              <div
                key={ex.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 ${
                  ex.backendSupported
                    ? 'border-kinetic-border bg-kinetic-card hover:border-kinetic-accent/50'
                    : 'border-amber-400/35 border-dashed bg-amber-500/5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-kinetic-muted">{ex.primaryJoint}</span>
                    {ex.backendSupported ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Ready
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                        <AlertTriangle className="h-3 w-3" />
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-kinetic-text">{ex.label}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-kinetic-muted">{ex.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-kinetic-border pt-3 text-[11px] font-medium text-kinetic-accentLight">
                  <span>{ex.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Live Workout Tracking Preview - LIGHT */}
      <section className={`py-20 sm:py-24 ${LIGHT_SECTION}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className={LIGHT_BADGE}>Interface Preview</span>
              <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${LIGHT_HEADING}`}>
                Live Workout Tracking Studio
              </h2>
              <p className={`mt-4 text-sm leading-relaxed ${LIGHT_BODY}`}>
                Start your camera, pick a confirmed exercise, and watch live skeleton landmarks,
                joint-angle callouts, phase transitions, estimated velocity, and posture alerts
                side-by-side without cluttered menus.
              </p>
              <ul className={`mt-6 space-y-2.5 text-sm ${LIGHT_HEADING}`}>
                {[
                  'Mirror-corrected HTML5 canvas skeleton overlay',
                  'Real Math.atan2 joint-angle & back-tilt tracking',
                  'Eccentric / concentric phase breakdown per rep',
                  'Save completed sessions directly to your workout history',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/app/workout"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-[#06100D] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#0F211B]"
              >
                Open Live Workout
                <ArrowRight className="h-4 w-4 text-emerald-300" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-kinetic-border bg-kinetic-bg p-5 text-kinetic-text shadow-glass sm:p-6">
                <div className="flex items-center justify-between border-b border-kinetic-border pb-3">
                  <span className="font-mono text-xs text-kinetic-accentLight">
                    /app/workout Layout Preview
                  </span>
                  <span className="rounded-full border border-kinetic-border bg-kinetic-card px-2.5 py-0.5 text-[10px] font-medium text-kinetic-muted">
                    No live data shown here
                  </span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-12">
                  <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-2xl border border-dashed border-kinetic-accent/30 bg-[#0A1913] p-4 text-center sm:col-span-8">
                    <Camera className="h-8 w-8 text-kinetic-accentLight/80" />
                    <p className="mt-2 text-xs font-semibold text-kinetic-text">
                      Webcam + 33-Landmark Canvas Area
                    </p>
                    <p className="mt-1 text-[11px] text-kinetic-muted">
                      Activates only when you grant camera permission
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:col-span-4 sm:grid-cols-1">
                    {['Reps', 'Phase', 'Primary Angle', 'Velocity'].map((m) => (
                      <div
                        key={m}
                        className="rounded-xl border border-kinetic-border bg-kinetic-card/75 px-3 py-2.5"
                      >
                        <p className="text-[10px] uppercase tracking-wider text-kinetic-muted">{m}</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-kinetic-accentLight">—</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Performance Analytics Preview - DARK */}
      <section className="bg-kinetic-bg py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-kinetic-border bg-kinetic-card/70 p-6 shadow-glass">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-kinetic-border pb-3">
                  <div>
                    <p className="text-sm font-bold text-kinetic-text">Analytics Dashboard Architecture</p>
                    <p className="text-xs text-kinetic-muted">
                      Built automatically from your saved workout sessions
                    </p>
                  </div>
                  <span className="rounded-full border border-kinetic-accent/30 bg-kinetic-accent/10 px-2.5 py-0.5 text-[10px] font-semibold text-kinetic-accentLight">
                    Conceptual Preview
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: 'Avg Velocity', v: 'Backend Calc' },
                    { k: 'Velocity Drop', v: 'Backend Calc' },
                    { k: 'Risk Level', v: 'Low / Mod / High' },
                    { k: 'Fatigue At Rep', v: 'Auto Detected' },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-xl border border-kinetic-border bg-[#0A1913] p-3"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-kinetic-muted">{item.k}</p>
                      <p className="mt-1.5 font-mono text-xs font-semibold text-kinetic-accentLight">{item.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-kinetic-border bg-[#0A1913] p-5">
                  <div className="flex h-28 items-end justify-between gap-2 px-2" aria-hidden="true">
                    {[72, 68, 65, 62, 58, 54, 49, 44].map((h, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-kinetic-accent/25 to-kinetic-accent/75"
                          style={{ height: `${h}%` }}
                        />
                        <span className="font-mono text-[9px] text-kinetic-muted/70">R{i + 1}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-center text-[11px] text-kinetic-muted">
                    Illustrative bar shape only — actual charts render exclusively from saved backend sessions.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="surface-badge">Performance Analytics Preview</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-kinetic-text sm:text-4xl">
                Turn raw repetitions into readable trends.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-kinetic-muted">
                Every saved session automatically receives backend-computed average velocity,
                velocity drop percentage, risk classification, and a concise insight summary so
                you can review pacing and posture across workouts.
              </p>
              <Link to="/app/analytics" className="btn-primary mt-8">
                Explore Analytics
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AI Fitness Assistant Preview - LIGHT */}
      <section className={`py-20 sm:py-24 ${LIGHT_SECTION}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className={LIGHT_BADGE}>AI Fitness Assistant Preview</span>
              <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${LIGHT_HEADING}`}>
                Meet Kinetic AI Coach
              </h2>
              <p className={`mt-4 text-sm leading-relaxed ${LIGHT_BODY}`}>
                A dedicated coaching chat workspace with suggested technique prompts, message
                history, and timestamps — designed to help you review form and pacing at a glance.
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-700/20 bg-emerald-100 p-3.5 text-xs text-[#214D3B]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  Live in English &amp; Hinglish — ask about form cues, movement velocity, fatigue
                  trends, or your saved workouts.
                </span>
              </div>
              <Link
                to="/app/chat"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-[#06100D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F211B]"
              >
                <MessageSquare className="h-4 w-4 text-emerald-300" />
                Open Kinetic AI Coach
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-kinetic-border bg-kinetic-card p-5 text-kinetic-text shadow-soft sm:p-6">
                <div className="flex items-center gap-3 border-b border-kinetic-border pb-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-kinetic-accent/25 bg-kinetic-accent/15 text-kinetic-accentLight">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-kinetic-text">Kinetic AI Coach</p>
                    <p className="text-xs font-medium text-kinetic-accentLight">
                      Online English &amp; Hinglish
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm border border-kinetic-accent/20 bg-kinetic-accent/15 px-4 py-2.5 text-kinetic-text">
                    What does movement velocity mean?
                  </div>
                  <div className="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm border border-kinetic-border bg-kinetic-bg px-4 py-3 text-kinetic-text">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-kinetic-accentLight">
                      Kinetic AI Coach
                    </p>
                    Movement velocity tracks how fast you complete the lifting phase of each rep.
                    A steady drop across a set usually signals building fatigue.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials - DARK */}
      <section
        id="reviews"
        className="border-y border-kinetic-border bg-kinetic-bg py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                Sample / Demo Content Only
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-kinetic-text sm:text-4xl">
                Feedback Section Preview
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-kinetic-muted">
              No real customer testimonials are fabricated here. Replace these sample layout slots
              once verified beta-user feedback is collected.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SAMPLE_REVIEWS.map((item) => (
              <div
                key={item.author}
                className="flex flex-col justify-between rounded-2xl border border-kinetic-border bg-kinetic-card/80 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-kinetic-accent/40"
              >
                <div>
                  <span className="inline-block rounded-full border border-kinetic-border bg-kinetic-bg px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-kinetic-accentLight">
                    {item.label}
                  </span>
                  <p className="mt-4 text-sm italic leading-relaxed text-kinetic-text/90">
                    {item.quote}
                  </p>
                </div>
                <div className="mt-6 border-t border-kinetic-border pt-3">
                  <p className="text-sm font-bold text-kinetic-text">{item.author}</p>
                  <p className="text-xs text-kinetic-muted">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ - LIGHT */}
      <section className={`py-20 sm:py-24 ${LIGHT_SECTION}`}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className={LIGHT_BADGE}>FAQ</span>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${LIGHT_HEADING}`}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-cardLight"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#06100D] transition-colors hover:bg-emerald-50 sm:text-base"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-emerald-900/10 px-5 py-4 text-sm leading-relaxed text-[#456456]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Footer - DARK */}
      <footer className="border-t border-kinetic-border bg-[#06100D] pt-16 pb-10 text-kinetic-text">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-kinetic-border pb-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <Logo variant="dark" size="lg" />
              <p className="mt-4 text-sm leading-relaxed text-kinetic-muted">
                Your AI-Powered Personal Fitness Intelligence Platform. Real-time webcam movement
                tracking, velocity insights, and structured workout reports.
              </p>
            </div>

            <p className="max-w-md rounded-xl border border-kinetic-border bg-kinetic-card/60 p-4 text-xs leading-relaxed text-kinetic-muted">
              Disclaimer: KinetiQ Pro provides informational movement estimates and is not a
              medical device. Consult a qualified professional for medical or rehabilitation
              advice.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 text-xs text-kinetic-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} KinetiQ Pro.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#product" className="transition-colors hover:text-kinetic-accentLight">Product</a>
              <a href="#features" className="transition-colors hover:text-kinetic-accentLight">Features</a>
              <a href="#how-it-works" className="transition-colors hover:text-kinetic-accentLight">How It Works</a>
              <Link to="/app" className="transition-colors hover:text-kinetic-accentLight">Dashboard</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
