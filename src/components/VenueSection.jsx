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
        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Get directions to ${venue.name}`}
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#E8734A] to-[#B84F27] shadow-[0_4px_0_0_#7A2E17,0_6px_14px_rgba(0,0,0,0.3)] ring-2 ring-white/70 transition-all duration-200 hover:shadow-[0_3px_0_0_#7A2E17,0_5px_10px_rgba(0,0,0,0.3)] hover:translate-y-[1px] hover:scale-105 active:translate-y-[4px] active:scale-95 active:shadow-[0_0px_0_0_#7A2E17,0_2px_6px_rgba(0,0,0,0.3)] sm:h-12 sm:w-12"
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 500ms ease-out, transform 500ms ease-out",
          }}
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-[#F4B860] opacity-50 blur-md motion-safe:animate-[pinPulse_2s_ease-in-out_infinite]" />
          <PinIcon className="h-5 w-5 text-white transition-transform duration-200 group-hover:scale-110 sm:h-6 sm:w-6" />

          <style>{`
            @keyframes pinPulse {
              0%, 100% { transform: scale(1); opacity: 0.35; }
              50% { transform: scale(1.15); opacity: 0.6; }
            }
          `}</style>
        </a>
      )}
    </Section>
  );
}

function PinIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}