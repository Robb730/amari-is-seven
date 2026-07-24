import { useState, useEffect } from "react";
import { eventDetails } from "../data/eventDetails";
import { useCountdown } from "../hooks/useCountdown";

// Add once to index.html <head> or your global font import:
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">

const BG_IMAGE = "/images/countdown-bg.webp";

export default function CountdownSection() {
  const { dateISO, displayDate, displayTime, childName, age } = eventDetails;
  const { days, hours, minutes, seconds, hasArrived } = useCountdown(dateISO);
  const [imgFailed, setImgFailed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="countdown"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#C9622E] via-[#B84F27] to-[#7A2E17] px-6 py-12 sm:py-16"
    >
      {/* Paw print texture — visible even before/instead of the photo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23FFFFFF'%3E%3Cellipse cx='30' cy='36' rx='4.5' ry='6'/%3E%3Cellipse cx='40' cy='31' rx='4.5' ry='6.5'/%3E%3Cellipse cx='50' cy='36' rx='4.5' ry='6'/%3E%3Cellipse cx='40' cy='48' rx='9' ry='8'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
      />

      {!imgFailed && (
        <>
          <img
            src={BG_IMAGE}
            alt=""
            aria-hidden="true"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity opacity-40"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#7A2E17]/70 via-[#7A2E17]/40 to-[#7A2E17]/80" />
        </>
      )}

      <div className="relative mx-auto flex max-w-md flex-col items-center gap-6 text-center md:max-w-lg lg:max-w-xl">
        {hasArrived ? (
          <p
            className="text-3xl font-semibold text-[#FFF4E8] sm:text-4xl"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            It's {childName}'s pawty day! 🐾
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2.5">
              <PawIcon className="h-4 w-4 text-[#F4B860]" />
              <p
                className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F4B860]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Countdown to the pawty
              </p>
              <PawIcon className="h-4 w-4 text-[#F4B860]" />
            </div>

            <div className="grid w-full grid-cols-4 gap-3 sm:gap-4">
              <DogTag value={days} label="Days" delay={0} mounted={mounted} />
              <DogTag value={hours} label="Hrs" delay={80} mounted={mounted} />
              <DogTag value={minutes} label="Min" delay={160} mounted={mounted} />
              <DogTag value={seconds} label="Sec" delay={240} mounted={mounted} pulse />
            </div>
          </>
        )}

        <div className="flex flex-col items-center gap-1">
          <p
            className="text-base font-semibold text-[#FFF4E8] sm:text-lg"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {displayDate}
          </p>
          <p
            className="text-[13px] font-medium text-[#FFF4E8]/70"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {displayTime}
          </p>
        </div>
      </div>
    </section>
  );
}

function DogTag({ value, label, delay, mounted, pulse }) {
  return (
    <div
      className="flex flex-col items-center transition-all duration-500 ease-out motion-reduce:transition-none"
      style={{
        transitionDelay: `${delay}ms`,
        opacity: mounted ? 1 : 0,
        transform: mounted
          ? "translateY(0) rotate(-1.5deg)"
          : "translateY(10px) rotate(-1.5deg) scale(0.9)",
      }}
    >
      <div
        className={`relative flex w-full flex-col items-center rounded-[14px] border border-white/15 bg-[#FFF4E8] px-2 py-3.5 shadow-[0_3px_0_0_rgba(0,0,0,0.18)] sm:px-3 sm:py-4 ${
          pulse ? "motion-safe:animate-[pulse_2s_ease-in-out_infinite]" : ""
        }`}
      >
        {/* Punch hole */}
        <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#7A2E17]/25 ring-1 ring-inset ring-[#7A2E17]/20 sm:top-2.5" />
        <span
          className="mt-2 text-2xl font-semibold leading-none tabular-nums text-[#7A2E17] sm:text-3xl"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {String(value).padStart(2, "0")}
        </span>
        <span
          className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B84F27]/80 sm:text-[11px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function PawIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="8.5" cy="10.5" rx="2" ry="2.7" />
      <ellipse cx="12.5" cy="8.7" rx="2" ry="2.9" />
      <ellipse cx="16.5" cy="10.5" rx="2" ry="2.7" />
      <ellipse cx="12.5" cy="16" rx="4.2" ry="3.6" />
    </svg>
  );
}