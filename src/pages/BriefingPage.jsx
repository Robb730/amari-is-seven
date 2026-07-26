import { useNavigate } from "react-router-dom";
import { useIsDesktop } from "../hooks/useIsDesktop";

const BRIEFING_IMAGE_MOBILE = "/images/start_mission.svg";
const BRIEFING_IMAGE_DESKTOP = "/images/start_mission_pc.svg";

export default function BriefingPage() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const activeSrc = isDesktop ? BRIEFING_IMAGE_DESKTOP : BRIEFING_IMAGE_MOBILE;

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-900">
      <img
        key={activeSrc}
        src={activeSrc}
        alt="A special birthday mission has arrived"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      <div className="relative flex min-h-dvh w-full items-end justify-center px-6 pb-12 sm:pb-16">
        <button
          type="button"
          onClick={() => navigate("/party")}
          className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#E8734A] to-[#B84F27] px-9 py-4 font-display text-base font-bold uppercase tracking-wide text-white shadow-[0_6px_0_0_#7A2E17,0_10px_20px_rgba(0,0,0,0.35)] ring-2 ring-white/80 transition-all duration-200 hover:shadow-[0_4px_0_0_#7A2E17,0_8px_16px_rgba(0,0,0,0.35)] hover:translate-y-[2px] active:translate-y-[6px] active:shadow-[0_0px_0_0_#7A2E17,0_2px_6px_rgba(0,0,0,0.35)] sm:px-11 sm:py-4.5 sm:text-lg"
        >
          {/* Pulsing glow ring behind the button */}
          <span className="absolute inset-0 -z-10 rounded-full bg-[#F4B860] opacity-60 blur-md motion-safe:animate-[startPulse_1.8s_ease-in-out_infinite]" />

          <PawIcon className="h-5 w-5 shrink-0 text-white sm:h-6 sm:w-6" />
          <span>Start mission</span>

          <style>{`
            @keyframes startPulse {
              0%, 100% { transform: scale(1); opacity: 0.45; }
              50% { transform: scale(1.15); opacity: 0.75; }
            }
          `}</style>
        </button>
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