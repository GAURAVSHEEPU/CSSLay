'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  ChevronRight,
  Code2,
  Grid3X3,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { Tilt3DCard } from '@/components/three/Tilt3DCard';

const HeroEnergyScene = dynamic(
  () => import('@/components/three/HeroEnergyScene'),
  { ssr: false }
);
const FloatingOrbCanvas = dynamic(
  () => import('@/components/three/FloatingOrbCanvas'),
  { ssr: false }
);
const SculptedTorusCanvas = dynamic(
  () => import('@/components/three/SculptedTorusCanvas'),
  { ssr: false }
);

const SHOWCASE_CARDS = [
  {
    id: 'flexbox-nav',
    title: 'Adaptive Flex Studio',
    tag: 'Flexbox',
    preset: 'flex-cards',
    preview: (
      <div className="flex h-full w-full flex-col justify-between rounded-xl bg-[#161616] p-3">
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#222222] p-2">
          <div className="h-3 w-8 rounded bg-[#FF5500]" />
          <div className="flex gap-1.5">
            <div className="h-2.5 w-6 rounded bg-white/25" />
            <div className="h-2.5 w-6 rounded bg-white/25" />
            <div className="h-2.5 w-6 rounded bg-white/25" />
          </div>
        </div>
        <div className="flex flex-1 items-center gap-2 pt-3">
          <div className="h-full flex-1 rounded-lg bg-[#FF5500]/90 shadow-glow" />
          <div className="h-full flex-1 rounded-lg border border-white/10 bg-[#222222]" />
          <div className="h-full flex-1 rounded-lg border border-white/10 bg-[#222222]" />
        </div>
      </div>
    ),
  },
  {
    id: 'bento-grid',
    title: 'Bento Matrix Grid',
    tag: 'CSS Grid',
    preset: 'bento-grid',
    preview: (
      <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-2 rounded-xl bg-[#161616] p-3">
        <div className="col-span-2 rounded-lg bg-gradient-to-br from-[#FF5500] to-[#B83800]" />
        <div className="row-span-2 rounded-lg border border-white/10 bg-[#222222]" />
        <div className="rounded-lg border border-white/10 bg-[#222222]" />
        <div className="rounded-lg border border-white/10 bg-[#2B2B2B]" />
      </div>
    ),
  },
  {
    id: '3d-perspective',
    title: '3D Perspective Stack',
    tag: '3D Transform',
    preset: 'perspective-stack',
    preview: (
      <div
        className="flex h-full w-full items-center justify-center rounded-xl bg-[#161616] p-3"
        style={{ perspective: '500px' }}
      >
        <div
          className="h-24 w-32 rounded-xl border border-[#FF5500]/60 bg-gradient-to-br from-[#FF5500] to-[#111111] shadow-glow"
          style={{ transform: 'rotateY(-22deg) rotateX(14deg)' }}
        />
      </div>
    ),
  },
];

export function LandingClient() {
  const { scrollYProgress } = useScroll();
  const heroParallax = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F5F3EE] text-[#111111]">
      {/* Subtle Flowing Editorial Curves */}
      <svg
        aria-hidden
        viewBox="0 0 1440 900"
        className="pointer-events-none fixed inset-0 h-full w-full opacity-40"
        fill="none"
      >
        <path
          d="M-120 260 C 320 120, 680 420, 1560 180"
          stroke="#111111"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <path
          d="M-100 680 C 420 520, 920 820, 1540 580"
          stroke="#FF5500"
          strokeOpacity="0.09"
          strokeWidth="1"
        />
      </svg>

      {/* Sticky Minimalist Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-[#F5F3EE]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111111] text-white">
              <Layers className="h-4 w-4 text-[#FF5500]" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#111111]">
              CSS<span className="text-[#FF5500]">lay</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-xs font-medium text-[#5C5C5C] md:flex">
            <a
              href="#"
              className="border-b-2 border-[#FF5500] pb-1 text-[#111111]"
            >
              Home
            </a>
            <a href="#about" className="transition hover:text-[#111111]">
              About
            </a>
            <a href="#playgrounds" className="transition hover:text-[#111111]">
              Tools
            </a>
            <a href="#showcase" className="transition hover:text-[#111111]">
              Presets
            </a>
            <a href="#workflow" className="transition hover:text-[#111111]">
              Process
            </a>
          </nav>

          <Link
            href="/editor"
            className="group inline-flex items-center gap-2 rounded-full border border-[#111111]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111111] shadow-soft transition hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white"
          >
            Open Editor
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 pb-20 pt-10 lg:grid-cols-12 lg:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C5C5C]">
              <span className="h-[1.5px] w-7 bg-[#FF5500]" />
              Interactive CSS Studio
            </div>

            <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#111111] sm:text-7xl">
              MAKE
              <br />
              LAYOUTS
              <br />
              <span className="text-[#FF5500]">MOVE.</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#5C5C5C] sm:text-base">
              A visual CSS studio turning complex Flexbox, Grid, and 3D
              perspective layouts into interactive, production-ready code.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/editor"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3.5 text-xs font-semibold text-white shadow-glow transition hover:bg-[#FF6B1A]"
              >
                Explore Visual Studio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#showcase"
                className="inline-flex items-center gap-2.5 rounded-full px-3 py-2 text-xs font-semibold text-[#111111] transition hover:text-[#FF5500]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/20 bg-white shadow-soft">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
                Watch Presets
              </a>
            </div>
          </motion.div>

          {/* 3D WebGL Energy Ribbon + Obsidian Core */}
          <motion.div
            style={{ y: heroParallax }}
            className="relative h-[420px] w-full sm:h-[520px] lg:col-span-6"
          >
            <HeroEnergyScene />
            <div className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-xs font-mono text-[#5C5C5C] sm:flex">
              <span className="font-bold text-[#111111]">01</span>
              <span className="text-[10px]">03</span>
              <div className="h-14 w-[1px] bg-gradient-to-b from-[#FF5500] to-transparent" />
            </div>
          </motion.div>
        </section>

        {/* ABOUT & METRICS SPLIT */}
        <section
          id="about"
          className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <Tilt3DCard className="group rounded-3xl border border-black/10 bg-[#111111] p-3 shadow-soft">
              <div className="relative h-[280px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A]">
                <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                  About Studio
                </div>
                <FloatingOrbCanvas distort={0.42} />
              </div>
            </Tilt3DCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-7 lg:pl-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C5C5C]">
                <span className="h-[1.5px] w-7 bg-[#FF5500]" />
                About CSSlay
              </div>
              <motion.div
                style={{ rotate: starRotate }}
                className="text-[#FF5500]"
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>
            </div>

            <h2 className="font-display text-3xl font-bold leading-tight text-[#111111] sm:text-4xl">
              We are a visual studio that believes in the power of{' '}
              <span className="text-[#FF5500]">CSS intuition.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C5C5C]">
              Manipulate real browser Flexbox, Grid, and 3D transforms in an
              interactive canvas while clean HTML and CSS stream live in your
              workspace.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-black/10 pt-7">
              <div>
                <div className="font-display text-3xl font-bold text-[#111111]">
                  2x
                </div>
                <div className="mt-1 text-xs text-[#5C5C5C]">
                  Layout Engines
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[#111111]">
                  3D
                </div>
                <div className="mt-1 text-xs text-[#5C5C5C]">
                  Perspective Controls
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[#FF5500]">
                  100%
                </div>
                <div className="mt-1 text-xs text-[#5C5C5C]">
                  Native Browser CSS
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3D SERVICES / PLAYGROUND CARDS */}
        <section id="playgrounds" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C5C5C]">
                <span className="h-[1.5px] w-7 bg-[#FF5500]" />
                Our Tools
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#111111] sm:text-4xl">
                From concept to creation —{' '}
                <span className="text-[#FF5500]">we do it all.</span>
              </h2>
              <Link
                href="/editor"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] shadow-soft transition hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                Open All Tools
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* 3 Staggered Light/3D Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
              <Tilt3DCard className="group rounded-3xl border border-black/[0.08] bg-white p-5 shadow-soft">
                <div className="flex h-full flex-col justify-between gap-7">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white">
                    <Box className="h-4 w-4 text-[#FF5500]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      Flexbox Studio
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5C5C]">
                      Direction, justify, align, wrap, gap, and per-item order.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="h-12 w-24 rounded-xl bg-gradient-to-r from-[#111111] to-[#FF5500]" />
                    <Link
                      href="/editor?preset=flex-cards"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition group-hover:bg-[#FF5500]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard className="group rounded-3xl border border-black/[0.08] bg-white p-5 shadow-soft sm:-translate-y-4">
                <div className="flex h-full flex-col justify-between gap-7">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white">
                    <Grid3X3 className="h-4 w-4 text-[#FF5500]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      CSS Grid Matrix
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5C5C]">
                      Track sizing, spans, and responsive grid placement.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="grid h-12 w-24 grid-cols-3 gap-1 rounded-xl bg-[#111111] p-1.5">
                      <div className="col-span-2 rounded bg-[#FF5500]" />
                      <div className="rounded bg-white/20" />
                      <div className="col-span-3 rounded bg-white/15" />
                    </div>
                    <Link
                      href="/editor?preset=bento-grid"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition group-hover:bg-[#FF5500]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard className="group rounded-3xl border border-black/[0.08] bg-white p-5 shadow-soft">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white">
                      <Code2 className="h-4 w-4 text-[#FF5500]" />
                    </div>
                    <Link
                      href="/editor?preset=perspective-stack"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition group-hover:bg-[#FF5500]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      3D &amp; Live Code
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C5C]">
                      Perspective transforms and clean HTML/CSS export.
                    </p>
                  </div>
                  <div className="h-24 w-full overflow-hidden rounded-2xl bg-[#111111]">
                    <FloatingOrbCanvas distort={0.25} />
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* SELECTED PRESETS SHOWCASE */}
        <section id="showcase" className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C5C5C]">
                <span className="h-[1.5px] w-7 bg-[#FF5500]" />
                Selected Presets
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#111111] sm:text-4xl">
                Layouts We&apos;ve Brought{' '}
                <span className="text-[#FF5500]">to Life.</span>
              </h2>
              <div className="mt-6 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#111111]">
                  <ArrowLeft className="h-4 w-4" />
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#111111]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-8">
              {SHOWCASE_CARDS.map((card) => (
                <Link
                  key={card.id}
                  href={`/editor?preset=${card.preset}`}
                  className="block"
                >
                  <Tilt3DCard className="group rounded-3xl bg-[#111111] p-3 text-white shadow-soft">
                    <div className="h-40 w-full">{card.preview}</div>
                    <div className="mt-3 flex items-center justify-between px-1 pb-1">
                      <div>
                        <h3 className="font-display text-sm font-semibold text-white">
                          {card.title}
                        </h3>
                        <span className="text-[11px] text-white/60">
                          {card.tag}
                        </span>
                      </div>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white transition group-hover:border-[#FF5500] group-hover:bg-[#FF5500]">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Tilt3DCard>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW + 3D SCULPTED TORUS */}
        <section
          id="workflow"
          className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-20 lg:grid-cols-12"
        >
          <div className="h-[300px] w-full lg:col-span-4">
            <SculptedTorusCanvas />
          </div>

          <div className="lg:col-span-4">
            <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C5C5C]">
              <span className="h-[1.5px] w-7 bg-[#FF5500]" />
              Our Process
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#111111] sm:text-4xl">
              A Simple Process.
              <br />
              A Big <span className="text-[#FF5500]">Impact.</span>
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-4">
            {[
              {
                num: '01',
                title: 'Discover & Build',
                desc: 'Add, nest, and reorder layout nodes visually.',
              },
              {
                num: '02',
                title: 'Create & Tweak',
                desc: 'Adjust Flexbox, Grid, and 3D transforms in real time.',
              },
              {
                num: '03',
                title: 'Deliver Clean Code',
                desc: 'Copy or export responsive HTML and CSS instantly.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-4 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-soft"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 font-mono text-xs font-bold text-[#111111]">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C5C5C]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DARK OBSIDIAN CTA BANNER */}
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-4">
          <div className="relative overflow-hidden rounded-3xl bg-[#111111] p-8 text-white shadow-2xl sm:p-11">
            <div
              aria-hidden
              className="pointer-events-none absolute right-44 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-[#FF5500]/30 blur-[80px]"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Let&apos;s Create Something{' '}
                  <span className="text-[#FF5500]">Extraordinary</span>{' '}
                  Together.
                </h2>
                <p className="mt-2 text-xs text-white/65 sm:text-sm">
                  Have a layout in mind? Build it visually and export clean CSS
                  in seconds.
                </p>
              </div>
              <Link
                href="/editor"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3.5 text-xs font-semibold text-white shadow-glow transition hover:bg-[#FF6B1A]"
              >
                Launch CSSlay Editor
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/[0.08] bg-[#F5F3EE] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#5C5C5C] sm:flex-row">
          <div className="flex items-center gap-2 font-display font-bold text-[#111111]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
            CSS<span className="text-[#FF5500]">lay</span> Studio
          </div>
          <div>Visual Flexbox, CSS Grid &amp; 3D Layout Playground</div>
        </div>
      </footer>
    </div>
  );
}
