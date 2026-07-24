import { useState } from "react";
import Section from "./Section";
import { eventDetails } from "../data/eventDetails";

const RSVP_DEADLINE = "August 9, 2026";

export default function RSVPSection() {
  const { rsvp, childName, venue, guestName } = eventDetails;
  const hasLink = Boolean(rsvp.url);
  const telHref = rsvp.contactNumber
    ? `tel:${rsvp.contactNumber.replace(/[^\d+]/g, "")}`
    : null;

  const [response, setResponse] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const deadlinePassed = new Date() > new Date(RSVP_DEADLINE);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!response) return;
    setSubmitted(true);

    if (hasLink) {
      try {
        const url = new URL(rsvp.url);
        url.searchParams.set("response", response);
        fetch(url.toString(), { mode: "no-cors" }).catch(() => {});
      } catch {
        /* ignore malformed url */
      }
    }
  };

  return (
    <Section
      id="rsvp"
      imageSrc="/images/rsvp.webp"
      imageAlt={`RSVP for ${childName}'s party`}
      placeholderFile="rsvp.webp"
      displayMode="flow"
      contentPosition="overlay"
      overlayAlign="center"
    >
      {(isRevealed) => (
        <div className="relative">
          {/* Paw print flash — plays once on entrance, then disappears */}
          {isRevealed && (
            <PawFlash className="pointer-events-none absolute -top-6 left-1/2 h-10 w-10 -translate-x-1/2 text-[#F4B860]" />
          )}

          <div
            className="flex flex-col items-center rounded-xl text-center transition-all"
            style={{
              width: "clamp(180px, 65vw, 320px)",
              gap: "clamp(6px, 1.5vw, 14px)",
              padding: "clamp(10px, 3vw, 24px)",
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed
                ? "translateY(0) scale(1) rotate(0deg)"
                : "translateY(14px) scale(0.85) rotate(-4deg)",
              transitionDuration: "600ms",
              transitionTimingFunction: isRevealed
                ? "cubic-bezier(0.34, 1.56, 0.64, 1)" // overshoot/bounce on the way in
                : "ease-out",
            }}
          >
            {guestName && (
              <p
                className="font-display text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                style={{ fontSize: "clamp(11px, 2.8vw, 15px)" }}
              >
                Hello, <span className="font-bold text-yellow-300">{guestName}!</span>
              </p>
            )}

            {!submitted && !deadlinePassed && (
              <>
                <p
                  className="font-display font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                  style={{ fontSize: "clamp(11px, 2.8vw, 16px)" }}
                >
                  Please RSVP by {RSVP_DEADLINE}
                </p>
                <form
                  onSubmit={handleSubmit}
                  className="flex w-full flex-col"
                  style={{ gap: "clamp(8px, 2vw, 14px)" }}
                >
                  <div className="relative w-full">
                    <select
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      aria-label="RSVP response"
                      className="w-full appearance-none rounded-2xl border-2 border-white/70 bg-white/95 font-display font-semibold text-marshall shadow-sm outline-none transition-all duration-200 focus-visible:border-chase focus-visible:ring-4 focus-visible:ring-chase/20"
                      style={{
                        fontSize: "clamp(11px, 2.6vw, 14px)",
                        padding:
                          "clamp(10px, 2.6vw, 14px) clamp(36px, 8vw, 44px) clamp(10px, 2.6vw, 14px) clamp(14px, 3.4vw, 18px)",
                      }}
                    >
                      <option value="" disabled>
                        Select your response
                      </option>
                      <option value="yes">Yes, I&apos;ll be there!</option>
                      <option value="no">No, sorry can&apos;t make it</option>
                    </select>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-marshall/60"
                      style={{ width: "clamp(14px, 3.5vw, 18px)", height: "clamp(14px, 3.5vw, 18px)" }}
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <button
                    type="submit"
                    disabled={!response}
                    className="w-full rounded-full bg-chase font-display font-bold text-white shadow-md transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      fontSize: "clamp(10px, 2.6vw, 14px)",
                      padding: "clamp(6px, 1.8vw, 10px) clamp(10px, 3vw, 20px)",
                    }}
                  >
                    Submit RSVP
                  </button>
                </form>
              </>
            )}

            {submitted && (
              <>
                <p
                  className="font-display font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                  style={{ fontSize: "clamp(11px, 2.8vw, 14px)" }}
                >
                  You RSVPed:{" "}
                  {response === "yes" ? "Yes, I'll be there!" : "No, sorry can't make it"}
                </p>
                {response === "yes" && (
                  <p
                    className="font-display text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                    style={{ fontSize: "clamp(9px, 2.4vw, 12px)" }}
                  >
                    Reserved seats: 1
                  </p>
                )}
              </>
            )}

            {deadlinePassed && !submitted && (
              <p
                className="font-display font-semibold text-yellow-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                style={{ fontSize: "clamp(10px, 2.6vw, 14px)" }}
              >
                RSVP deadline has passed. You can no longer make changes.
              </p>
            )}

            {(submitted || deadlinePassed) && venue?.mapsUrl && (
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-chase font-display font-bold text-white shadow-md transition active:scale-95"
                style={{
                  fontSize: "clamp(10px, 2.6vw, 14px)",
                  padding: "clamp(6px, 1.8vw, 10px) clamp(10px, 3vw, 20px)",
                }}
              >
                Locate the Venue
              </a>
            )}
          </div>
        </div>
      )}
    </Section>
  );
}

function PawFlash({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className} motion-safe:animate-[pawFlash_700ms_ease-out_forwards]`}
      aria-hidden="true"
    >
      <ellipse cx="8.5" cy="10.5" rx="2" ry="2.7" />
      <ellipse cx="12.5" cy="8.7" rx="2" ry="2.9" />
      <ellipse cx="16.5" cy="10.5" rx="2" ry="2.7" />
      <ellipse cx="12.5" cy="16" rx="4.2" ry="3.6" />
      <style>{`
        @keyframes pawFlash {
          0% { opacity: 0; transform: translate(-50%, 6px) scale(0.6) rotate(-15deg); }
          40% { opacity: 0.9; transform: translate(-50%, -4px) scale(1.1) rotate(4deg); }
          100% { opacity: 0; transform: translate(-50%, -14px) scale(1) rotate(0deg); }
        }
      `}</style>
    </svg>
  );
}