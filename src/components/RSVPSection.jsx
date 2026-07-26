import { useState, useEffect } from "react";
import Section from "./Section";
import { eventDetails } from "../data/eventDetails";
import { supabase } from "../utils/supabaseClient";

// Pinned to Melbourne/AEST (+10:00), same approach as eventDetails.dateISO.
// If you ever move this deadline to Oct or later, switch to +11:00 (AEDT).
const RSVP_DEADLINE_ISO = "2026-08-09T23:59:59+10:00";
const RSVP_DEADLINE_DISPLAY = "August 9, 2026";

export default function RSVPSection() {
  const [guest, setGuest] = useState(null);
  const [loadingGuest, setLoadingGuest] = useState(true);
  const [response, setResponse] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deadlinePassed, setDeadlinePassed] = useState(
    () => new Date() > new Date(RSVP_DEADLINE_ISO)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setDeadlinePassed(new Date() > new Date(RSVP_DEADLINE_ISO));
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const guestId = sessionStorage.getItem("guestId");
    if (!guestId) {
      setLoadingGuest(false);
      return;
    }

    (async () => {
      const { data } = await supabase
        .from("guests")
        .select("id, first_name, last_name, rsvp_status")
        .eq("id", guestId)
        .maybeSingle();

      if (data) {
        setGuest(data);
        if (data.rsvp_status && data.rsvp_status !== "pending") {
          setResponse(data.rsvp_status);
          setSubmitted(true);
        }
      }
      setLoadingGuest(false);
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!response || !guest || deadlinePassed) return;

    setSubmitting(true);
    const { error } = await supabase
      .from("guests")
      .update({ rsvp_status: response })
      .eq("id", guest.id);
    setSubmitting(false);

    if (!error) setSubmitted(true);
  };

  const handleChangeResponse = () => {
    if (deadlinePassed) return;
    setSubmitted(false);
  };

  return (
    <Section
      id="rsvp"
      imageSrc="/images/rsvp.webp"
      imageAlt={`RSVP for ${guest ? guest.first_name : "your"} invitation`}
      placeholderFile="rsvp.webp"
      displayMode="flow"
      contentPosition="overlay"
      overlayAlign="center"
    >
      {(isRevealed) => (
        <div className="relative">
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
                ? "cubic-bezier(0.34, 1.56, 0.64, 1)"
                : "ease-out",
            }}
          >
            {loadingGuest ? (
              <p
                className="font-display text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                style={{ fontSize: "clamp(11px, 2.8vw, 14px)" }}
              >
                Loading your invite...
              </p>
            ) : (
              <>
                {guest && !deadlinePassed && (
                  <p
                    className="font-display text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                    style={{ fontSize: "clamp(11px, 2.8vw, 15px)" }}
                  >
                    Hi, <span className="font-bold text-yellow-300">{guest.first_name}</span>!
                    Please RSVP by {RSVP_DEADLINE_DISPLAY}
                  </p>
                )}

                {!submitted && !deadlinePassed && (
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
                      disabled={!response || submitting}
                      className="w-full rounded-full bg-chase font-display font-bold text-white shadow-md transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                      style={{
                        fontSize: "clamp(10px, 2.6vw, 14px)",
                        padding: "clamp(6px, 1.8vw, 10px) clamp(10px, 3vw, 20px)",
                      }}
                    >
                      {submitting ? "Saving..." : "Submit RSVP"}
                    </button>
                  </form>
                )}

                {submitted && response && (
                  <p
                    className="font-display font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                    style={{ fontSize: "clamp(11px, 2.8vw, 14px)" }}
                  >
                    You RSVPed:{" "}
                    {response === "yes" ? "Yes, I'll be there!" : "No, sorry can't make it"}
                  </p>
                )}

                {deadlinePassed && (
                  <p
                    className="font-display font-semibold text-yellow-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                    style={{ fontSize: "clamp(10px, 2.6vw, 14px)" }}
                  >
                    RSVP deadline has passed.{" "}
                    {submitted
                      ? "Your response is now locked in and can no longer be changed."
                      : "You did not submit an RSVP in time."}
                  </p>
                )}

                {submitted && !deadlinePassed && (
  <button
    type="button"
    onClick={handleChangeResponse}
    className="group relative mt-1 w-full rounded-full bg-gradient-to-b from-[#F4B860] to-[#D68C2E] font-display font-bold text-[#5C3612] shadow-[0_3px_0_0_#8A5A1A,0_5px_10px_rgba(0,0,0,0.25)] ring-2 ring-white/70 transition-all duration-200 hover:shadow-[0_2px_0_0_#8A5A1A,0_4px_8px_rgba(0,0,0,0.25)] hover:translate-y-[1px] active:translate-y-[3px] active:shadow-[0_0px_0_0_#8A5A1A,0_2px_4px_rgba(0,0,0,0.25)]"
    style={{
      fontSize: "clamp(10px, 2.6vw, 14px)",
      padding: "clamp(6px, 1.8vw, 10px) clamp(10px, 3vw, 20px)",
    }}
  >
    Change my response
  </button>
)}
              </>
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