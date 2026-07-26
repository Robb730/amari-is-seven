import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useIsDesktop } from "../hooks/useIsDesktop";
import beep from "./audio/beep.mp3.wav";

const MISSION_ALERT_IMAGE_MOBILE = "/images/mission_alert.svg";
const MISSION_ALERT_IMAGE_DESKTOP = "/images/mission_alert_pc.svg";
const BUTTON_IMAGE = "/images/button.svg";
const AUDIO_LOOP_COUNT = 3;

export default function MissionAlertPage() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const activeSrc = isDesktop
    ? MISSION_ALERT_IMAGE_DESKTOP
    : MISSION_ALERT_IMAGE_MOBILE;

  const audioRef = useRef(null);
  const playCountRef = useRef(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    playCountRef.current = 0;

    const handleEnded = () => {
      playCountRef.current += 1;
      if (playCountRef.current < AUDIO_LOOP_COUNT) {
        audio.currentTime = 0;
        audio.play().catch(() => {
          // Autoplay was blocked after the first play; fallback below handles it.
        });
      }
    };

    audio.addEventListener("ended", handleEnded);

    // Try to play as soon as the page mounts — this only succeeds if the
    // browser still considers the earlier "accept mission" / login click
    // a valid, recent user gesture.
    audio.currentTime = 0;
    audio.play().catch(() => {
      // Autoplay blocked (common on Safari/iOS). Fall back to starting
      // on the next tap anywhere on the page, then resume the loop count.
      const resumeOnInteraction = () => {
        audio.play().catch(() => {});
        window.removeEventListener("pointerdown", resumeOnInteraction);
        window.removeEventListener("keydown", resumeOnInteraction);
      };
      window.addEventListener("pointerdown", resumeOnInteraction, { once: true });
      window.addEventListener("keydown", resumeOnInteraction, { once: true });
    });

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
    };
  }, []);

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-900">
      <audio ref={audioRef} src={beep} preload="auto" />

      <img
        key={activeSrc}
        src={activeSrc}
        alt="Mission alert"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      <button
        type="button"
        onClick={() => navigate("/briefing")}
        aria-label="Press to accept mission"
        className="group absolute inset-x-0 bottom-[33%] mx-auto w-[25%] max-w-[130px] scale-100 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/80
  [@media(min-width:640px)_and_(max-width:770px)]:!bottom-[33%]
  [@media(min-width:640px)_and_(max-width:770px)]:!w-[35%]
  [@media(min-width:640px)_and_(max-width:770px)]:!scale-100
  [@media(min-width:770px)_and_(max-width:1020px)]:!bottom-[33%]
  [@media(min-width:770px)_and_(max-width:1020px)]:!w-[40%]
  [@media(min-width:770px)_and_(max-width:1020px)]:!scale-130
  [@media(min-width:1020px)_and_(max-width:1080px)]:!bottom-[33%]
  [@media(min-width:1020px)_and_(max-width:1080px)]:!w-[40%]
  [@media(min-width:1020px)_and_(max-width:1080px)]:!scale-130
  [@media(min-width:1080px)_and_(max-width:1280px)]:!bottom-[33%]
  [@media(min-width:1080px)_and_(max-width:1280px)]:!w-[40%]
  [@media(min-width:1080px)_and_(max-width:1280px)]:!scale-140
  [@media(min-width:1280px)]:!bottom-[33%]
  [@media(min-width:1280px)]:!w-[40%]
  [@media(min-width:1280px)]:!scale-135"
      >
        <img
          src={BUTTON_IMAGE}
          alt=""
          aria-hidden="true"
          className="w-full motion-safe:animate-[missionPulse_1.6s_ease-in-out_infinite] transition-transform duration-150 group-hover:scale-95 group-active:scale-95"
          draggable={false}
        />
        <style>{`
          @keyframes missionPulse {
            0%, 100% {
              transform: scale(1);
              filter: drop-shadow(0 0 0px rgba(255,255,255,0));
            }
            50% {
              transform: scale(1.08);
              filter: drop-shadow(0 0 14px rgba(255, 90, 90, 0.75));
            }
          }
        `}</style>
      </button>
    </div>
  );
}