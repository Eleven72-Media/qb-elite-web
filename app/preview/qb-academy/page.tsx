import { PhotoBackdrop } from "@/components/marketing/photo-backdrop";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  MapPin,
  Mic,
} from "lucide-react";
import Link from "next/link";

import { FootballIcon } from "@/components/marketing/football-icon";
import {
  DashedDivider,
  SectionHeader,
} from "@/components/marketing/section-header";
import { Button } from "@/components/ui/button";

import { ContactForm } from "../contact-form";

export const metadata = {
  title: "QB Academy | QB Elite",
  description:
    "In-person quarterback training with QB Elite coaches. Train one session at a time, or join a 6-week or 10+ week program with the right coach for your area.",
};

/**
 * /preview/qb-academy — the QB Academy tab (training).
 *
 * Leads with the Academy itself, then the training programs (one
 * session at a time, 6-week, 10+ weeks) → find-your-coach (regional
 * split) → why QB Elite → schedule form. Reworked Dec 2026.
 */
export default function QbAcademyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-navyDeep text-white">
      <Hero />
      <ProgramsSection />
      <FindYourCoach />
      <WhyDifferent />
      <ScheduleSection />
    </main>
  );
}

/* ───────────────────────────── HERO ───────────────────────────── */

function Hero() {
  return (
    <section className="relative isolate flex min-h-[560px] w-full items-end overflow-hidden bg-brand-navy md:min-h-[640px]">
      <PhotoBackdrop
        src="/photos/coach-instruction.webp"
        position="object-[60%_center] md:object-[center_12%]"
        priority
      />
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-white">
            Quarterback Training
          </span>
        </div>
        <h1 className="mt-6 font-display text-[56px] uppercase leading-[0.92] tracking-tight text-white md:text-[104px] lg:text-[128px]">
          QB <span className="text-primary">Academy.</span>
        </h1>
        <p className="mt-7 max-w-[640px] text-base leading-relaxed text-white/80 md:text-lg">
          In-person training with QB Elite coaches. Come for one session or
          commit to a full program, and work with the right coach for where
          you live.
        </p>
        <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link href="#programs">
            <Button
              size="lg"
              className="group h-14 w-full rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(182,32,37,0.55)] hover:bg-primary/90 sm:w-auto"
            >
              See The Programs
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="#find-your-coach">
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-full rounded-none border-white/30 bg-white/5 px-6 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur hover:bg-white/15 hover:text-white sm:w-auto"
            >
              Find Your Coach
            </Button>
          </Link>
        </div>
      </div>
      <DashedDivider position="bottom" tone="light" />
    </section>
  );
}

/* ─────────────────────────── 01 PROGRAMS ─────────────────────────── */

type Program = {
  id: string;
  eyebrow: string;
  title: string;
  weeks: string;
  description: string;
  includes: string[];
  cta: string;
  featured?: boolean;
};

const PROGRAMS: Program[] = [
  {
    id: "single",
    eyebrow: "Pay Each Time",
    title: "One At A Time",
    weeks: "1 session",
    description:
      "Book a session when you need one. A good place to start, or to tune up before a big week.",
    includes: [
      "1:1 or small-group session",
      "Pay per session",
      "No commitment",
    ],
    cta: "Find Your Coach",
  },
  {
    id: "6-week",
    eyebrow: "Training Program",
    title: "6-Week",
    weeks: "6 sessions",
    description:
      "Six weeks of steady work to lock in your mechanics and build habits that hold up on Friday night.",
    includes: [
      "6 weekly 1:1 or small-group sessions",
      "Video review after every session",
      "Direct text access to your coach",
    ],
    cta: "Find Your Coach",
    featured: true,
  },
  {
    id: "10-plus",
    eyebrow: "Training Program",
    title: "10+ Weeks",
    weeks: "10+ sessions",
    description:
      "Long-term development. Mechanics, film study, football IQ, and leadership, week over week.",
    includes: [
      "10 or more weekly 1:1 or small-group sessions",
      "Full game-film breakdown",
      "Direct text access to your coach",
      "Mid-program progress report",
      "Off-season and in-season training",
    ],
    cta: "Find Your Coach",
  },
];

function ProgramsSection() {
  return (
    <section
      id="programs"
      className="relative bg-white px-5 py-24 text-foreground md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="01"
          eyebrow="Training Programs"
          title={
            <>
              Pick Your <span className="text-primary">Game Plan.</span>
            </>
          }
          subhead="We'll handle the coaching. You choose how to start: one session at a time, 6 weeks, or 10+ weeks."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>

        <p className="mt-10 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/55">
          Pricing depends on your area. Ask your coach for a quote.
        </p>
      </div>
    </section>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const featured = program.featured;
  return (
    <article
      className={`group relative flex flex-col overflow-hidden border p-8 shadow-[0_4px_20px_rgba(0,41,71,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,41,71,0.12)] ${
        featured
          ? "border-primary bg-brand-navy text-white"
          : "border-brand-navy/12 bg-white"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-[3px] ${
          featured ? "bg-primary" : "origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
        }`}
      />

      <div className="flex items-center justify-between">
        <p
          className={`text-[11px] font-extrabold uppercase tracking-[0.24em] ${
            featured ? "text-primary" : "text-primary"
          }`}
        >
          {program.eyebrow}
        </p>
        <span
          className={`text-[10px] font-extrabold uppercase tracking-[0.18em] ${
            featured ? "text-white/55" : "text-brand-navy/45"
          }`}
        >
          {program.weeks}
        </span>
      </div>

      <h3
        className={`mt-5 font-display text-[44px] uppercase leading-none tracking-tight md:text-[56px] ${
          featured ? "text-white" : "text-brand-navy"
        }`}
      >
        {program.title}
      </h3>

      <p
        className={`mt-4 text-[15px] leading-relaxed ${
          featured ? "text-white/80" : "text-foreground/70"
        }`}
      >
        {program.description}
      </p>

      <ul className="mt-7 flex-1 space-y-2.5">
        {program.includes.map((item) => (
          <li
            key={item}
            className={`flex items-start gap-2.5 text-[14px] leading-snug ${
              featured ? "text-white/85" : "text-foreground/80"
            }`}
          >
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                featured ? "text-primary" : "text-primary"
              }`}
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>

      <Link href="#find-your-coach" className="mt-8 block">
        <Button
          size="lg"
          className={`h-12 w-full rounded-none text-[12px] font-extrabold uppercase tracking-[0.16em] ${
            featured
              ? "bg-primary text-white shadow-[0_12px_30px_rgba(182,32,37,0.45)] hover:bg-primary/90"
              : "bg-brand-navy text-white hover:bg-brand-navyDeep"
          }`}
        >
          {program.cta}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </article>
  );
}

/* ─────────────────────────── 02 FIND YOUR COACH ─────────────────────────── */

type CoachPath = {
  id: string;
  region: string;
  coach: string;
  description: string;
  cta: string;
  href: string;
};

const COACH_PATHS: CoachPath[] = [
  {
    id: "south",
    region: "Southern Salt Lake County · Utah County · Juab County",
    coach: "Coach Smith",
    description:
      "Train with Dustin Smith, QB Elite owner and head coach.",
    cta: "Message Coach Smith",
    href: "#schedule",
  },
  {
    id: "north",
    region: "Northern Salt Lake County · Davis County · Weber County And North",
    coach: "Coach Miller",
    description:
      "Train with Justin Miller. Direct scheduling — pick a time and confirm in a couple of clicks.",
    cta: "Schedule With Coach Miller",
    href: "https://app.mycoachflow.co/book/justin-miller-pzoq",
  },
  {
    id: "out-of-state",
    region: "Anywhere Else",
    coach: "Coach Smith + Coach Miller",
    description:
      "Live somewhere else, in Utah or out of state? Send us a message and we’ll connect you with the right coach.",
    cta: "Message Our Coaches",
    href: "#schedule",
  },
];

function FindYourCoach() {
  return (
    <section
      id="find-your-coach"
      className="relative bg-brand-graphite px-5 py-24 text-foreground md:px-10 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[140px]"
      />
      <div className="relative mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="02"
          eyebrow="Find Your Coach"
          title={
            <>
              Paired With The
              <br />
              <span className="text-primary">Right Coach.</span>
            </>
          }
          subhead="QB Elite assigns you a coach based on where you live so you're working with someone close enough to train in person, week over week."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {COACH_PATHS.map((p) => (
            <CoachPathCard key={p.id} path={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CoachPathCard({ path }: { path: CoachPath }) {
  const external = path.href.startsWith("http");
  return (
    <Link
      href={path.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group relative flex flex-col overflow-hidden border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)] transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_18px_40px_rgba(0,41,71,0.10)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
        <MapPin className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-navy/55">
        {path.region}
      </p>
      <p className="mt-2 font-display text-[28px] uppercase tracking-tight text-brand-navy md:text-[32px]">
        {path.coach}
      </p>
      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-foreground/70">
        {path.description}
      </p>
      <div className="mt-7 flex items-center justify-between border-t border-brand-navy/10 pt-5">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-navy">
          {path.cta}
        </span>
        <span className="flex h-9 w-9 items-center justify-center bg-brand-navy/8 text-brand-navy transition-colors group-hover:bg-primary group-hover:text-white">
          {external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </span>
      </div>
    </Link>
  );
}

/* ─────────────────────────── 03 WHY DIFFERENT ─────────────────────────── */

const PILLARS = [
  {
    icon: FootballIcon,
    title: "Mechanics",
    description:
      "Footwork, throwing motion, base, and finish — drilled in every session until they hold up under pressure.",
  },
  {
    icon: BookOpen,
    title: "Film Study",
    description:
      "We review your reps after every session and break down opponent tape so you walk into Friday night with answers.",
  },
  {
    icon: Brain,
    title: "Football IQ",
    description:
      "Coverage recognition, protections, hot reads. The decision-making layer that separates good from elite.",
  },
  {
    icon: Mic,
    title: "Leadership",
    description:
      "Cadence, communication, and the mindset to lead the huddle. Quarterbacks lead — we coach the soft skills too.",
  },
] as const;

function WhyDifferent() {
  return (
    <section className="relative bg-white px-5 py-24 text-foreground md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="03"
          eyebrow="Why QB Elite Training"
          title={
            <>
              The Complete
              <br />
              <span className="text-primary">Quarterback.</span>
            </>
          }
          subhead="Other programs train arms or athleticism. QB Elite trains the four things that actually win Friday nights."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="flex flex-col border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
                <p.icon
                  className={p.icon === FootballIcon ? "h-8 w-8" : "h-6 w-6"}
                  strokeWidth={1.75}
                />
              </div>
              <h3 className="mt-6 font-display text-[26px] uppercase leading-tight tracking-tight text-brand-navy">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-foreground/70">
                {p.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── 04 SCHEDULE ─────────────────────────── */

function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="relative scroll-mt-16 overflow-hidden bg-brand-navyDeep px-5 py-24 md:px-10 md:py-32"
    >
      <div className="relative mx-auto grid w-full max-w-[1320px] gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
        <SectionHeader
          number="04"
          eyebrow="Schedule"
          title={
            <>
              Ready To Schedule{" "}
              <span className="text-primary">Your Session?</span>
            </>
          }
          subhead="Tell us where you live and which program you're interested in. We'll get you set up with your coach."
        />
        <ContactForm />
      </div>
    </section>
  );
}
