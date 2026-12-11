import { CalendarDays } from "lucide-react";
import Button from "../../components/common/Button/Button";
import Reveal from "../../components/common/Reveal/Reveal";

export default function Registration() {
  return (
    <section
      aria-labelledby="registration-heading"
      className="container-x flex min-h-[85svh] items-center
                 justify-center pb-16 pt-32 sm:pb-20 sm:pt-40"
    >
      <Reveal y={20} className="w-full max-w-4xl">
        <div
          className="glass-strong relative isolate overflow-hidden
                     rounded-[2rem] px-6 py-14 text-center
                     sm:px-12 sm:py-20"
        >
          {/* Subtle prismatic highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12
                       top-0 h-px bg-gradient-to-r
                       from-transparent via-mint-light/70
                       to-amber/40"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32
                       -top-32 -z-10 h-72 w-72 rounded-full
                       bg-mint/10 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32
                       -right-32 -z-10 h-72 w-72 rounded-full
                       bg-amber/10 blur-[100px]"
          />

          {/* Registration icon */}
          <div
            className="mx-auto flex h-16 w-16 items-center
                       justify-center rounded-2xl
                       border border-mint-light/25
                       bg-mint/5 text-mint-light sm:h-20 sm:w-20"
          >
            <CalendarDays
              aria-hidden="true"
              className="h-7 w-7 stroke-[1.5] sm:h-9 sm:w-9"
            />
          </div>

          <p className="eyebrow mt-8 justify-center">
            Registration
          </p>

          <h1
            id="registration-heading"
            className="mt-6 font-display text-[clamp(2.5rem,7vw,5rem)]
                       font-bold leading-[0.95] tracking-tight
                       text-chalk"
          >
            Registration will
            <span className="mt-2 block text-amber">
              open soon.
            </span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-md text-sm
                       leading-relaxed text-slate-300 sm:text-base"
          >
            We're preparing for RIC’27. Registration details
            will be announced here soon.
          </p>

          <div
            className="mt-8 inline-flex items-center gap-2
                       rounded-full border border-chalk/10
                       bg-ink-deep/30 px-4 py-2"
          >
            <CalendarDays
              aria-hidden="true"
              className="h-3.5 w-3.5 text-mint-light"
            />

            <time
              dateTime="2027-01-16"
              className="font-mono text-[10px] uppercase
                         tracking-[0.15em] text-mint-light
                         sm:text-xs"
            >
              16 January 2027
            </time>
          </div>

          {/* Navigation actions */}
          <div
            className="mt-10 flex flex-wrap items-center
                       justify-center gap-3 sm:gap-4"
          >
            <Button to="/" arrow>
              Back to Home
            </Button>

            <Button to="/events" variant="ghost">
              Explore Events
            </Button>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-12 h-px w-24
                       bg-gradient-to-r from-transparent
                       via-chalk/25 to-transparent"
          />

          <p
            className="mt-6 font-mono text-[9px] uppercase
                       leading-relaxed tracking-[0.18em]
                       text-slate-400 sm:text-[10px]"
          >
            Research and Industrial Conclave · IIT Indore
          </p>
        </div>
      </Reveal>
    </section>
  );
}
