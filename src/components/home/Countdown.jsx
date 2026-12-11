import { useEffect, useState } from "react";
import Reveal from "../common/Reveal/Reveal";

const EVENT_DATE = new Date("2027-01-16T00:00:00+05:30").getTime();

function getTimeLeft() {
  const difference = Math.max(0, EVENT_DATE - Date.now());
  const totalSeconds = Math.ceil(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isComplete: difference === 0,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    if (Date.now() >= EVENT_DATE) return;

    const interval = setInterval(() => {
      const remaining = getTimeLeft();
      setTimeLeft(remaining);

      if (remaining.isComplete) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      aria-labelledby="countdown-heading"
      className="container-x py-16 sm:py-24"
    >
      <Reveal y={20}>
        <div className="mx-auto max-w-3xl text-center">

          {/* Section heading */}
          <p className="eyebrow justify-center">
            The Countdown
          </p>

          <h2
            id="countdown-heading"
            className="mt-4 font-display text-4xl font-semibold
                       tracking-tight text-chalk sm:text-6xl"
          >
            {timeLeft.isComplete ? (
              "RIC’27 is here!"
            ) : (
              <>
                Time to <span className="text-mint-light">Go.</span>
              </>
            )}
          </h2>

          {/* Countdown container */}
          <div
            role="timer"
            aria-live="off"
            className="glass relative mx-auto mt-8 overflow-hidden
                       rounded-2xl border border-chalk/15
                       sm:mt-10 sm:rounded-3xl"
          >
            {/* Subtle prismatic edge */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-0 h-px
                         bg-gradient-to-r from-transparent
                         via-mint-light/70 to-amber/50"
            />

            {/* Timer units */}
            <div className="grid grid-cols-4 divide-x
                            divide-chalk/10 py-6 sm:py-9">
              {units.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-col items-center
                             justify-center px-1 sm:px-5"
                >
                  <span
                    className="font-display text-3xl font-semibold
                               leading-none tracking-tight
                               text-chalk tabular-nums
                               sm:text-6xl md:text-7xl"
                  >
                    {String(value).padStart(2, "0")}
                  </span>

                  <span
                    className="mt-3 font-mono text-[8px] uppercase
                               tracking-[0.12em] text-mint-light
                               sm:mt-4 sm:text-xs
                               sm:tracking-[0.2em]"
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0
                         bottom-0 h-px bg-gradient-to-r
                         from-transparent via-amber/30
                         to-transparent"
            />
          </div>

          {/* Event date */}
          <p className="mt-6 font-mono text-xs uppercase
                        tracking-[0.25em] text-amber sm:text-sm">
            <time dateTime="2027-01-16">
              16 January 2027
            </time>
          </p>

        </div>
      </Reveal>
    </section>
  );
}
