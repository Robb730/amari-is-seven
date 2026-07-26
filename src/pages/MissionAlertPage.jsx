import { useNavigate } from "react-router-dom";
import { useIsDesktop } from "../hooks/useIsDesktop";

const MISSION_ALERT_IMAGE_MOBILE = "/images/mission_alert.svg";
const MISSION_ALERT_IMAGE_DESKTOP = "/images/mission_alert_pc.svg";
const BUTTON_IMAGE = "/images/button.svg";

export default function MissionAlertPage() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const activeSrc = isDesktop
    ? MISSION_ALERT_IMAGE_DESKTOP
    : MISSION_ALERT_IMAGE_MOBILE;

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-900">
      <img
        key={activeSrc}
        src={activeSrc}
        alt="Mission alert"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      {/*
        Tuned per breakpoint (Tailwind default widths):
        - base   (<640px)  phones — iPhone SE/XR/12/14, Pixel 7, etc: confirmed good
        - sm     (≥640px)  large phones landscape / small tablets
        - md     (≥768px)  iPad Mini/Air/Pro portrait
        - lg     (≥1024px) iPad landscape, Surface, small laptops
        - xl     (≥1280px) laptops/desktop monitors
        Adjust any single tier below without affecting the others.
      */}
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
