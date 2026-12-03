import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Citrus,
  Heart,
  PackageCheck,
  Sparkles
} from 'lucide-react';

import orangeImage from '../assets/images/rila-jelly-orange.jpg';
import tamarindImage from '../assets/images/rila-jelly-tamarind.jpg';
import mangoImage from '../assets/images/rila-jelly-mango.jpg';

const flavors = [
  {
    name: 'Orange',
    image: orangeImage,
    color: '#f47700',
    note: 'Bright, sunny and full of citrus joy.'
  },
  {
    name: 'Tamarind',
    image: tamarindImage,
    color: '#8d5524',
    note: 'A tangy little twist for your day.'
  },
  {
    name: 'Mango',
    image: mangoImage,
    color: '#f4bd00',
    note: 'A golden taste of mango sunshine.'
  }
];

const milestones = [
  {
    chapter: 'CHAPTER 01',
    title: 'A little idea, full of joy',
    description: 'A playful jelly made for the little moments worth sharing.',
    tag: 'THE BEGINNING',
    icon: Sparkles
  },
  {
    chapter: 'CHAPTER 02',
    title: 'Fruit takes centre stage',
    description: 'Orange, tamarind and mango bring bold colour and character to every bite.',
    tag: 'THREE BRIGHT FLAVOURS',
    icon: Citrus
  },
  {
    chapter: 'CHAPTER 03',
    title: 'A pack for every kind of day',
    description: 'Pick a jar to share around or a handy sachet for a little treat on the go.',
    tag: 'MADE TO SHARE',
    icon: PackageCheck
  },
  {
    chapter: 'CHAPTER 04',
    title: 'More joy, wherever life goes',
    description: 'From lunch breaks to family time, there is always room for a little sweetness.',
    tag: 'THE JOURNEY CONTINUES',
    icon: Heart
  }
];

type JellyShowcaseProps = {
  setActiveCustomerTab: (tab: 'products' | 'contact') => void;
  setSelectedCategory: (category: string) => void;
};

export const JellyShowcase: React.FC<JellyShowcaseProps> = ({
  setActiveCustomerTab,
  setSelectedCategory
}) => {
  const [activeFlavor, setActiveFlavor] = useState(0);
  const flavorTrackRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: flavorScrollProgress } = useScroll({
    target: flavorTrackRef,
    offset: ['start start', 'end end']
  });
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%']
  });
  const timelineProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const flavor = flavors[activeFlavor];

  useMotionValueEvent(flavorScrollProgress, 'change', (progress) => {
    const scrollPosition = Math.max(0, Math.min(1, progress));
    const nextFlavor = Math.min(flavors.length - 1, Math.floor(scrollPosition * flavors.length));
    setActiveFlavor((current) => current === nextFlavor ? current : nextFlavor);
  });

  const showFlavor = (index: number) => {
    setActiveFlavor((index + flavors.length) % flavors.length);
  };

  const browseJelly = () => {
    setSelectedCategory('Jelly & Sweets');
    setActiveCustomerTab('products');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="space-y-0">
      <section
        ref={flavorTrackRef}
        id="jelly-flavours"
        className="relative h-[calc(300svh-39rem)] xl:h-[calc(300svh-21rem)]"
        aria-label="RILA Jelly flavour showcase"
      >
        <div className="sticky top-[143px] z-30 xl:top-[99px]">
          <div className="absolute inset-x-0 top-0 z-30 text-white">
            <div className="mx-auto w-full max-w-7xl px-4 py-2 sm:px-8 sm:py-3 lg:px-12">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('jelly-flavours')}
                  className="shrink-0 px-0 py-2 text-sm font-black tracking-[0.18em] text-white drop-shadow-lg sm:text-base"
                  aria-label="RILA Jelly home"
                >
                  RILA <span className="font-medium tracking-[0.12em]">JELLY</span>
                </button>
                <button
                  type="button"
                  onClick={browseJelly}
                  className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-stone-950 shadow-lg transition hover:bg-amber-50 sm:px-5 sm:text-sm"
                >
                  Shop Jelly <ArrowRight className="ml-1 inline h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            className="relative isolate flex h-[calc(100svh-13rem)] flex-col overflow-hidden bg-[#f47700] text-white xl:h-[calc(100svh-7rem)]"
            style={{
              backgroundColor: flavor.color,
              transition: prefersReducedMotion ? 'none' : 'background-color 0.65s ease'
            }}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={flavor.name}
                src={flavor.image}
                alt={`RILA Jelly ${flavor.name} jar and sachet with ${flavor.name.toLowerCase()} fruit`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.99 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
                fetchPriority="high"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65" />
            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end justify-between gap-2 px-4 pb-20 sm:gap-3 sm:px-8 sm:pb-10 lg:px-12">
              <div className="min-w-0 max-w-sm rounded-2xl bg-black/25 p-3 shadow-lg backdrop-blur-sm sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/80 sm:text-xs">
                  A little taste of joy
                </p>
                <h1 className="mt-1 font-serif-display text-xl font-black leading-tight sm:text-4xl">
                  RILA Jelly {flavor.name}
                </h1>
                <p className="mt-1 text-[11px] text-white/90 sm:text-sm">{flavor.note}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:gap-2">
                <button
                  type="button"
                  onClick={() => showFlavor(activeFlavor - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/40 sm:h-12 sm:w-12"
                  aria-label="Previous flavour"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => showFlavor(activeFlavor + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/40 sm:h-12 sm:w-12"
                  aria-label="Next flavour"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-4">
              {flavors.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => showFlavor(index)}
                  aria-label={`Show ${item.name} flavour`}
                  aria-pressed={activeFlavor === index}
                  className={`h-2.5 rounded-full border border-white/80 transition-all ${activeFlavor === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/80'}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('jelly-story')}
              className="absolute bottom-3 right-4 z-20 hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 sm:flex lg:right-12"
            >
              Scroll to discover <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section
        id="jelly-story"
        ref={timelineRef}
        className="scroll-mt-8 overflow-hidden bg-[#17183f] px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
            <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-amber-300">A little more about RILA Jelly</p>
            <h2 className="mt-4 font-serif-display text-3xl font-black leading-tight sm:text-5xl">
              Real fruit. Real joy. Made to share.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/80 sm:text-base">
              From a burst of flavour to a pack passed around, every RILA Jelly moment is a reason to smile.
            </p>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div className="absolute bottom-4 left-[15px] top-4 w-px bg-white/15 md:left-1/2 md:-translate-x-1/2" />
            <motion.div
              className="absolute bottom-4 left-[15px] top-4 w-px origin-top bg-gradient-to-b from-amber-300 to-orange-500 md:left-1/2 md:-translate-x-1/2"
              style={{ scaleY: timelineProgress }}
            />

            <div className="space-y-8 sm:space-y-12">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={milestone.chapter}
                    className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-4 md:grid-cols-[1fr_5rem_1fr] md:gap-0"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.7 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                      className="absolute left-[7px] top-1/2 z-10 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.65)] md:left-1/2 md:-translate-x-1/2"
                      aria-hidden="true"
                    />
                    <div className={`col-start-2 min-w-0 ${isLeft ? 'md:col-start-1 md:pr-10 md:text-right' : 'md:col-start-3 md:pl-10'}`}>
                      <motion.article
                        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.05 }}
                        className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-xl backdrop-blur-md sm:p-7"
                      >
                        <div className={`flex items-center gap-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-300/15 text-amber-300">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="text-[10px] font-extrabold tracking-[0.22em] text-amber-300 sm:text-xs">
                            {milestone.chapter}
                          </span>
                        </div>
                        <h3 className="mt-4 font-serif-display text-xl font-bold sm:text-2xl">{milestone.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-indigo-100/75">{milestone.description}</p>
                        <span className="mt-5 inline-flex rounded-full border border-white/10 bg-black/10 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-indigo-100/70">
                          {milestone.tag}
                        </span>
                      </motion.article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 text-center sm:mt-16">
            <button
              type="button"
              onClick={browseJelly}
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold text-[#17183f] shadow-lg transition hover:bg-amber-200"
            >
              Find your flavour <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
