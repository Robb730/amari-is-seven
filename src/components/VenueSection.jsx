import Section from "./Section";
import { eventDetails } from "../data/eventDetails";

export default function VenueSection() {
  const { venue } = eventDetails;

  return (
    <Section
      id="venue"
      imageSrc="/images/venue.webp"
      imageAlt="Party venue and mission details"
      placeholderFile="venue.webp"
      displayMode="flow"
      contentPosition="overlay"
    >
      {(isRevealed) => (
        <div className="relative">
          {isRevealed && <PawTrail className="absolute -left-16 bottom-2 h-10 w-20 text-[#F4B860]" />}

          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Get directions to ${venue.name}`}
            className="motion-safe:animate-[pinBob_2.4s_ease-in-out_infinite] inline-flex items-center gap-2 rounded-full bg-chase px-4 py-2 font-display text-xs font-bold text-white shadow-lg ring-1 ring-white/40 transition-all duration-200 hover:bg-chase-dark hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5 sm:py-2.5 sm:text-sm"
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 500ms ease-out, transform 500ms ease-out",
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className="whitespace-nowrap">Get directions</span>
          </a>
        </div>
      )}
    </Section>
  );
}

function PawTrail({ className }) {
  const prints = [
    { x: 0, delay: 0 },
    { x: 24, delay: 120 },
    { x: 48, delay: 240 },
    { x: 72, delay: 360 },
  ];
  return (
    <svg viewBox="0 0 96 40" className={className} aria-hidden="true">
      {prints.map((p, i) => (
        <g
          key={i}
          transform={`translate(${p.x}, ${i % 2 === 0 ? 4 : 16})`}
          className="motion-safe:animate-[pawTrail_900ms_ease-out_forwards]"
          style={{ animationDelay: `${p.delay}ms`, opacity: 0 }}
        >
          <ellipse cx="3.5" cy="6" rx="1.6" ry="2.1" fill="currentColor" />
          <ellipse cx="6.5" cy="4.8" rx="1.6" ry="2.3" fill="currentColor" />
          <ellipse cx="9.5" cy="6" rx="1.6" ry="2.1" fill="currentColor" />
          <ellipse cx="6.5" cy="10" rx="3.2" ry="2.8" fill="currentColor" />
        </g>
      ))}
      <style>{`
        @keyframes pawTrail {
          0% { opacity: 0; transform: translate(var(--tx, 0px), 4px) scale(0.7); }
          100% { opacity: 0.55; transform: translate(0, 0) scale(1); }
        }
      `}</style>
    </svg>
  );
}