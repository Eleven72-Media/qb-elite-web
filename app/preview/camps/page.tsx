import { PhotoBackdrop } from "@/components/marketing/photo-backdrop";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ClipboardCheck,
  Clock,
  MapPin,
  Repeat,
  Ticket,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";

import { FootballIcon } from "@/components/marketing/football-icon";
import {
  DashedDivider,
  SectionHeader,
} from "@/components/marketing/section-header";
import { Button } from "@/components/ui/button";

/** Rebuild hourly so past camps drop off without a deploy. */
export const revalidate = 3600;

export const metadata = {
  title: "Camps — Upcoming QB Elite Camps | QB Elite",
  description:
    "Quarterback camps built on mechanics, fundamentals, and continuous reps with elite coaching. QB Elite runs multiple camps every year across Utah and the Mountain West.",
};

/**
 * /preview/camps: hero → what to expect → real camp schedule (registration
 * happens on qbelite.com) → why a QB Elite camp → request a camp.
 */
export default function CampsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-navyDeep text-white">
      <Hero />
      <CampStructure />
      <UpcomingCamps />
      <WhyCamp />
      <FinalCta />
    </main>
  );
}

/* ─────────────────────────────── HERO ─────────────────────────────── */

function Hero() {
  return (
    <section className="relative isolate flex min-h-[560px] w-full items-end overflow-hidden bg-brand-navy md:min-h-[640px]">
      <PhotoBackdrop
        src="/photos/camp-coaching-line.webp"
        position="object-center"
        priority
      />
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-white">
            QB Elite Camps
          </span>
        </div>
        <h1 className="mt-6 font-display text-[56px] uppercase leading-none tracking-tight text-white md:text-[96px] lg:text-[116px]">
          Where The Next
          <br />
          Elite QBs
          <br />
          <span className="text-primary">Learn &amp; Compete.</span>
        </h1>
        <p className="mt-7 max-w-[640px] text-base leading-relaxed text-white/80 md:text-lg">
          Continuous reps. Elite coaching. Our camps teach quarterbacks the
          mechanics and fundamentals they need to become elite.
        </p>
        <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link href="#schedule">
            <Button
              size="lg"
              className="group h-14 w-full rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(182,32,37,0.55)] hover:bg-primary/90 sm:w-auto"
            >
              See Upcoming Camps
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="#structure">
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-full rounded-none border-white/30 bg-white/5 px-6 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur hover:bg-white/15 hover:text-white sm:w-auto"
            >
              What To Expect
            </Button>
          </Link>
        </div>
      </div>
      <DashedDivider position="bottom" tone="light" />
    </section>
  );
}

/* ──────────────────────────── 01 STRUCTURE ──────────────────────────── */

const STRUCTURE = [
  {
    icon: FootballIcon,
    title: "Mechanics First",
    description:
      "Footwork, base, and throwing motion. We teach the fundamentals that every good throw is built on.",
  },
  {
    icon: Repeat,
    title: "Continuous Reps",
    description:
      "This isn't a camp where kids stand around. Come ready to move, throw, and work.",
  },
  {
    icon: Users,
    title: "Coached At Your Level",
    description:
      "Our coaches work with different ages and experience levels, and they teach it so every QB understands it.",
  },
  {
    icon: ClipboardCheck,
    title: "Take It To Practice",
    description:
      "Every QB leaves with something to work on and take back to their own practice.",
  },
] as const;

function CampStructure() {
  return (
    <section
      id="structure"
      className="relative bg-white px-5 py-24 text-foreground md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="01"
          eyebrow="At Camp"
          title={
            <>
              What To <span className="text-primary">Expect.</span>
            </>
          }
          subhead="Our camps are about mechanics and fundamentals. We focus on what quarterbacks really need to learn to become elite."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STRUCTURE.map((s) => (
            <article
              key={s.title}
              className="flex flex-col border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
                <s.icon
                  className={s.icon === FootballIcon ? "h-8 w-8" : "h-6 w-6"}
                  strokeWidth={1.75}
                />
              </div>
              <h3 className="mt-6 font-display text-[26px] uppercase leading-tight tracking-tight text-brand-navy">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-foreground/70">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── 02 SCHEDULE ──────────────────────────── */

/**
 * Real camps, copied from qbelite.com/camps on 2026-12-21. Registration and
 * live spot counts stay on qbelite.com, so only mark a position sold out
 * here when it shows sold out there.
 */
type Session = {
  name: string;
  grades: string;
  time: string;
  soldOut?: string;
  note?: string;
};

type Camp = {
  id: string;
  /** YYYY-MM-DD. A camp drops off the page the day after it runs. */
  date: string;
  weekday: string;
  monthDay: string;
  title: string;
  registerUrl: string;
  sessions: Session[];
};

const CAMP_LOCATION = {
  name: "Sports City",
  address: "757 W 11400 S, Draper, UT",
};

const YOUTH: Session = {
  name: "Session 1",
  grades: "5th–7th Grade",
  time: "9:00 – 10:45 AM",
};
const OLDER: Session = {
  name: "Session 2",
  grades: "8th–12th Grade",
  time: "11:00 AM – 1:00 PM",
};

const CAMPS: Camp[] = [
  {
    id: "christmas-2026",
    date: "2026-12-30",
    weekday: "Wednesday",
    monthDay: "December 30",
    title: "Christmas Break Camp",
    registerUrl: "https://qbelite.com/camps/2026-christmas-break/",
    sessions: [
      { ...YOUTH, note: "QB spots almost gone" },
      { ...OLDER, soldOut: "QB spots sold out. WR, RB, and OL still open." },
    ],
  },
  {
    id: "mlk-2027",
    date: "2027-01-18",
    weekday: "Monday",
    monthDay: "January 18",
    title: "MLK Day Camp",
    registerUrl: "https://qbelite.com/camps/2027-mlk-day/",
    sessions: [YOUTH, OLDER],
  },
  {
    id: "presidents-2027",
    date: "2027-02-15",
    weekday: "Monday",
    monthDay: "February 15",
    title: "Presidents Day Camp",
    registerUrl: "https://qbelite.com/camps/2027-presidents-day-camp/",
    sessions: [YOUTH, OLDER],
  },
];

function UpcomingCamps() {
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "America/Denver",
  });
  const camps = CAMPS.filter((c) => c.date >= today);

  return (
    <section
      id="schedule"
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
          eyebrow="Upcoming Camps"
          title={
            <>
              Choose Your <span className="text-primary">Camp.</span>
            </>
          }
          subhead="For quarterbacks, receivers, running backs, and linemen. Choose your camp, then your session and position."
        />

        {camps.length === 0 ? (
          <p className="mt-14 border border-brand-navy/12 bg-white p-8 text-base text-foreground/70">
            New camp dates are coming soon.
          </p>
        ) : (
          <>
            <div className="mt-14 space-y-14">
              {camps.map((camp) => (
                <CampBlock key={camp.id} camp={camp} />
              ))}
            </div>
            <div className="mt-14 border-l-4 border-primary bg-white p-7 md:p-8">
              <h3 className="font-display text-[26px] uppercase leading-tight tracking-tight text-brand-navy">
                Before You Come
              </h3>
              <p className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-foreground/75">
                Camps are indoors, so wear athletic shoes and leave the cleats
                at home. Bring your own water. Quarterbacks, bring your own
                football, and get a receiver or lineman to sign up with you if
                you can.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function CampBlock({ camp }: { camp: Camp }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <CalendarDays className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
        <p className="font-display text-[28px] uppercase leading-tight tracking-tight text-brand-navy md:text-[36px]">
          {camp.title}
        </p>
        <span className="hidden h-px flex-1 bg-brand-navy/12 md:block" />
      </div>
      <p className="mt-2 text-[15px] font-semibold text-brand-navy/80 md:text-base">
        {camp.weekday}, {camp.monthDay}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {camp.sessions.map((session) => (
          <SessionCard key={session.name} camp={camp} session={session} />
        ))}
      </div>
    </div>
  );
}

function SessionCard({ camp, session }: { camp: Camp; session: Session }) {
  return (
    <article className="flex flex-col border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)]">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
        {session.name}
      </p>
      <h3 className="mt-2 font-display text-[32px] uppercase leading-tight tracking-tight text-brand-navy md:text-[38px]">
        {session.grades}
      </h3>
      {(session.soldOut ?? session.note) && (
        <p
          className={`mt-3 self-start px-3 py-1.5 text-[13px] font-bold leading-snug ${
            session.soldOut
              ? "bg-primary text-white"
              : "bg-primary/10 text-primary"
          }`}
        >
          {session.soldOut ?? session.note}
        </p>
      )}

      <dl className="mb-6 mt-6 grid gap-5 border-y border-brand-navy/10 py-5 sm:grid-cols-2">
        <CampMeta icon={Clock} label="Time">
          {session.time}
        </CampMeta>
        <CampMeta icon={MapPin} label="Location">
          {CAMP_LOCATION.name}
          <span className="block font-normal text-foreground/70">
            {CAMP_LOCATION.address}
          </span>
        </CampMeta>
        <CampMeta icon={Ticket} label="Quarterbacks">
          $95
        </CampMeta>
        <CampMeta icon={Ticket} label="WR, RB & OL">
          $60
        </CampMeta>
      </dl>

      <a
        href={`${camp.registerUrl}#tribe-tickets__tickets-form`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Register for ${camp.title}, ${session.grades}`}
        className="mt-auto flex h-12 w-full items-center justify-center gap-2 bg-primary text-[12px] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary/90"
      >
        Register
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </article>
  );
}

function CampMeta({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
      <div>
        <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-foreground/65">
          {label}
        </dt>
        <dd className="mt-0.5 text-[15px] font-semibold text-brand-navy">
          {children}
        </dd>
      </div>
    </div>
  );
}

/* ──────────────────────────── 03 WHY CAMP ──────────────────────────── */

const WHY_CAMP = [
  {
    icon: Trophy,
    title: "Elite Coaching",
    description:
      "You'll work with QB Elite coaches who know the position and know how to teach it.",
  },
  {
    icon: TrendingUp,
    title: "Built To Develop You",
    description:
      "The goal isn't a highlight. It's better feet, a better throw, and a better quarterback.",
  },
  {
    icon: CalendarDays,
    title: "Multiple Camps A Year",
    description:
      "Keep coming back to build on what you learned last time.",
  },
] as const;

function WhyCamp() {
  return (
    <section className="relative bg-white px-5 py-24 text-foreground md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="03"
          eyebrow="Why A QB Elite Camp"
          title={
            <>
              Better Reps. <span className="text-primary">Better Coaches.</span>
            </>
          }
          subhead="Some camps are there to showcase you to college coaches or send you home with a highlight tape. Ours are here to make you a better quarterback."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {WHY_CAMP.map((p) => (
            <article
              key={p.title}
              className="flex flex-col border border-brand-navy/12 bg-white p-7 shadow-[0_4px_20px_rgba(0,41,71,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
                <p.icon className="h-6 w-6" strokeWidth={1.75} />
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

/* ──────────────────────────── 04 FINAL CTA ──────────────────────────── */

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-navyDeep px-5 py-24 md:px-10 md:py-32">
      <PhotoBackdrop src="/photos/summer-camp-huddle.webp" position="object-[center_35%]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[140px]"
      />
      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-white">
            Don&rsquo;t See A Camp Near You?
          </p>
          <h2 className="mt-3 font-display text-[40px] uppercase leading-[1.02] tracking-tight text-white md:text-[64px]">
            Bring QB Elite{" "}
            <span className="text-primary">To You.</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-base leading-relaxed text-white/75 md:text-lg">
            We add new camp dates and host cities every season. If your
            region isn&rsquo;t on the schedule, message us — we can usually
            pull a regional camp together with enough interest.
          </p>
        </div>
        <Link href="/preview#contact">
          <Button
            size="lg"
            className="h-14 rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(182,32,37,0.55)] hover:bg-primary/90"
          >
            Request A Camp
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
