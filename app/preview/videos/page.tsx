import { PhotoBackdrop } from "@/components/marketing/photo-backdrop";
import {
  ArrowRight,
  Check,
  ClipboardList,
  CreditCard,
  MonitorPlay,
  Repeat,
  Shield,
  Target,
} from "lucide-react";
import Link from "next/link";

import {
  DashedDivider,
  SectionHeader,
} from "@/components/marketing/section-header";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Training Videos | QB Elite",
  description:
    "Quarterback training video packages from QB Elite: Mechanics & Drills, Mastering Offenses, and Dissecting Defenses. One-time purchase, no subscription.",
};

/**
 * /preview/videos — replaces the old app page. Three video packages
 * sold as one-time purchases (no subscription).
 *
 * TODO before launch: add prices + real checkout links. Until then every
 * card reads "Coming Soon" and its button goes to the contact form.
 */
export default function VideosPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-navyDeep text-white">
      <Hero />
      <PackagesSection />
      <LessonsSection />
      <HowItWorks />
      <FinalCta />
    </main>
  );
}

/* ───────────────────────────── HERO ───────────────────────────── */

function Hero() {
  return (
    <section className="relative isolate flex min-h-[560px] w-full items-end overflow-hidden bg-brand-navy md:min-h-[640px]">
      <PhotoBackdrop
        src="/photos/coach-classroom.webp"
        position="object-[62%_center] md:object-[center_45%]"
        priority
      />
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-white">
            Training Videos
          </span>
        </div>
        <h1 className="mt-6 font-display text-[56px] uppercase leading-[0.92] tracking-tight text-white md:text-[104px] lg:text-[128px]">
          Train Elite.
          <br />
          <span className="text-primary">Anywhere.</span>
        </h1>
        <p className="mt-7 max-w-[640px] text-base leading-relaxed text-white/80 md:text-lg">
          The QB Elite system on video. Pick the package you need, pay once,
          and get to work on your own time.
        </p>
        <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link href="#packages">
            <Button
              size="lg"
              className="group h-14 w-full rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(182,32,37,0.55)] hover:bg-primary/90 sm:w-auto"
            >
              See The Packages
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="#lessons">
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-full rounded-none border-white/30 bg-white/5 px-6 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur hover:bg-white/15 hover:text-white sm:w-auto"
            >
              What&rsquo;s Inside
            </Button>
          </Link>
        </div>
      </div>
      <DashedDivider position="bottom" tone="light" />
    </section>
  );
}

/* ─────────────────────────── 01 PACKAGES ─────────────────────────── */

const PACKAGES = [
  {
    id: "mechanics-drills",
    icon: Target,
    eyebrow: "On The Field",
    title: "Mechanics & Drills",
    description:
      "Build a throw you can repeat. Grip to finish, plus the drills that make it stick.",
    includes: [
      "Grip, arm positions, and lower body",
      "Stance and 3- and 5-step drops",
      "Throwing on the run",
      "Drills to work on your own",
    ],
  },
  {
    id: "mastering-offenses",
    icon: ClipboardList,
    eyebrow: "In The Playbook",
    title: "Mastering Offenses",
    description:
      "Know why the play works, not just where the ball goes. Run the offense like a coach on the field.",
    includes: [
      "Route concepts and progressions",
      "Formations and personnel",
      "Protections",
      "Timing your feet to the concept",
    ],
  },
  {
    id: "dissecting-defenses",
    icon: Shield,
    eyebrow: "Before The Snap",
    title: "Dissecting Defenses",
    description:
      "See it before it happens. Read the defense and know where to go with the ball.",
    includes: [
      "Fronts and coverage shells",
      "Reading coverage, before and after the snap",
      "Spotting blitz and pressure",
      "Finding the weak spot in each coverage",
    ],
  },
] as const;

function PackagesSection() {
  return (
    <section
      id="packages"
      className="relative scroll-mt-16 bg-white px-5 py-24 text-foreground md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="01"
          eyebrow="Video Packages"
          title={
            <>
              Pick Your <span className="text-primary">Package.</span>
            </>
          }
          subhead="Three packages, one complete quarterback. Start with the one you need most, or work through all three."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="group relative flex flex-col overflow-hidden border border-brand-navy/12 bg-white p-8 shadow-[0_4px_20px_rgba(0,41,71,0.05)] transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_18px_40px_rgba(0,41,71,0.12)]"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center bg-primary text-white">
                  <p.icon className="h-7 w-7" strokeWidth={1.75} />
                </div>
                <span className="bg-brand-navy px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">
                  Coming Soon
                </span>
              </div>
              <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.24em] text-primary">
                {p.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-[36px] uppercase leading-[1.02] tracking-tight text-brand-navy md:text-[44px]">
                {p.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/70">
                {p.description}
              </p>
              <ul className="mb-8 mt-7 flex-1 space-y-2.5">
                {p.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={2.5}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/preview#contact" className="block">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-none bg-brand-navy text-[12px] font-extrabold uppercase tracking-[0.16em] text-white hover:bg-brand-navyDeep"
                >
                  Ask About This Package
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── 02 LESSONS ─────────────────────────── */

/** From the "QB Elite Course 1: Mechanics" video outline (Dec 2026). */
const MECHANICS_LESSONS = [
  "Grip",
  "The 4 Arm Positions + The Off Hand",
  "Lower Body: Stride Direction And Length",
  "Stance: Shotgun And Under Center",
  "3-Step Drop",
  "5-Step Drop",
  "Hitching And Resetting",
  "Throwing On The Run, Right And Left",
  "Handoffs",
  "Play Action",
  "Pocket Movement",
];

function LessonsSection() {
  return (
    <section
      id="lessons"
      className="relative scroll-mt-16 bg-gradient-to-b from-brand-navy to-brand-navyDeep px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          number="02"
          eyebrow="Inside Mechanics & Drills"
          title={
            <>
              Every Rep, <span className="text-primary">Broken Down.</span>
            </>
          }
          subhead="A look at the mechanics lessons, from how you hold the ball to how you move in the pocket."
        />
        <ol className="mt-14 grid gap-x-10 md:grid-cols-2">
          {MECHANICS_LESSONS.map((lesson, i) => (
            <li
              key={lesson}
              className="flex items-center gap-5 border-b border-white/12 py-5"
            >
              <span className="w-10 shrink-0 font-display text-[26px] leading-none text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[15px] font-bold uppercase tracking-[0.06em] text-white md:text-base">
                {lesson}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────── 03 HOW IT WORKS ─────────────────────────── */

const STEPS = [
  {
    icon: CreditCard,
    title: "Pay Once",
    description: "Buy the package you want. No subscription and no monthly bill.",
  },
  {
    icon: MonitorPlay,
    title: "Watch Online",
    description: "Pull up a lesson at home, or on your phone at the field.",
  },
  {
    icon: Repeat,
    title: "Get Your Reps",
    description: "Watch it, go throw, then come back and check your work.",
  },
] as const;

function HowItWorks() {
  return (
    <section className="relative bg-brand-graphite px-5 py-24 text-foreground md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="03"
          eyebrow="How It Works"
          title={
            <>
              Buy It. Watch It. <span className="text-primary">Rep It.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <article
              key={s.title}
              className="flex flex-col border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
                <s.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-display text-[28px] uppercase leading-tight tracking-tight text-brand-navy">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-foreground/70">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FINAL CTA ─────────────────────────── */

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-navyDeep px-5 py-24 md:px-10 md:py-32">
      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-primary">
            Not Sure Where To Start?
          </p>
          <h2 className="mt-3 font-display text-[40px] uppercase leading-[1.02] tracking-tight text-white md:text-[64px]">
            Ask <span className="text-primary">A Coach.</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-base leading-relaxed text-white/75 md:text-lg">
            Tell us your age, your level, and what you&rsquo;re working on.
            We&rsquo;ll point you to the right package.
          </p>
        </div>
        <Link href="/preview#contact">
          <Button
            size="lg"
            className="h-14 rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(182,32,37,0.55)] hover:bg-primary/90"
          >
            Message Us
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
