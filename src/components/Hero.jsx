
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, CheckCircle2 } from 'lucide-react';
import HeroVisual from './HeroVisual';

import workoutVideo from '../../Untitled design.mp4';

export default function Hero() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      const progress = Math.min(
        Math.max(-rect.top / (rect.height * 0.65), 0),
        1
      );

      setScrollProgress(progress);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-kinetic-bg bg-hero-radial pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Background Video */}
      <video
        src={workoutVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        style={{
          opacity: 1 - scrollProgress,
          filter: `blur(${scrollProgress * 18}px)`,
          transform: `scale(${1 + scrollProgress * 0.05})`,
          transition: 'opacity 0.1s linear, filter 0.1s linear',
        }}
      />

      {/* Video Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-black/55"
        aria-hidden="true"
      />

      {/* Bottom Fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-64"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(10, 15, 25, 0.75) 65%, #0a0f19)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        aria-hidden="true"
      />

      {/* Original Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] bg-subtle-grid bg-[size:48px_48px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">

          {/* Copy Column */}
          <div className="lg:col-span-6 animate-fade-up">
            <h1 className="text-4xl font-extrabold tracking-tight text-kinetic-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Train Smarter.{' '}
              <span className="text-kinetic-accent">Move Better.</span>{' '}
              Perform Stronger.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-kinetic-muted sm:text-lg">
              Your intelligent fitness companion for real-time movement tracking, posture insights
              and personalized workout analytics.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/app" className="btn-primary px-7 py-3.5 text-sm shadow-glow">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a href="#features" className="btn-secondary-dark px-7 py-3.5 text-sm">
                <PlayCircle className="h-4 w-4 text-kinetic-accent" />
                Explore Features
              </a>
            </div>

            {/* Capability Highlights */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-kinetic-muted">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kinetic-accent" />
                Webcam-based computer vision
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kinetic-accent" />
                Voice & audio cueing
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kinetic-accent" />
                Structured session reports
              </span>
            </div>
          </div>

          {/* Original Visual Column */}
          <div className="lg:col-span-6 lg:pl-6">
            <HeroVisual />
          </div>

        </div>
      </div>
    </section>
  );
}
