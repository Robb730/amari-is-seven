// pages/PartyPage.jsx
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import IntroSection from "../components/IntroSection";
import CountdownSection from "../components/CountdownSection";
import VenueSection from "../components/VenueSection";
import GallerySection from "../components/GallerySection";
import RSVPSection from "../components/RSVPSection";
import partyTheme from "./audio/party-theme.mp3.wav";


const MUSIC_SRC = "/audio/party-theme.mp3";

export default function PartyPage() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  // Try to autoplay as soon as the party page mounts — this only
  // succeeds if the browser still considers the guest's earlier
  // "View invitation" click a valid, recent user gesture.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Autoplay blocked (common on Safari/iOS). Fall back to
        // starting music on the very next tap anywhere on the page.
        setAutoplayBlocked(true);
      });
  }, []);

  useEffect(() => {
    if (!autoplayBlocked) return;

    const startOnFirstTap = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
      setAutoplayBlocked(false);
      window.removeEventListener("pointerdown", startOnFirstTap);
    };

    window.addEventListener("pointerdown", startOnFirstTap);
    return () => window.removeEventListener("pointerdown", startOnFirstTap);
  }, [autoplayBlocked]);

  const handleExit = () => {
    if (!window.confirm("Exit the invitation and return to the login screen?")) return;
    sessionStorage.removeItem("guestVerified");
    sessionStorage.removeItem("guestId");
    navigate("/gate", { replace: true });
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="relative w-full">
      <audio ref={audioRef} src={partyTheme} loop preload="auto" />

      <button
        type="button"
        onClick={handleExit}
        aria-label="Exit invitation"
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/25 active:scale-90 sm:h-12 sm:w-12"
      >
        <ExitIcon className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
      </button>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/25 active:scale-90 sm:h-12 sm:w-12"
      >
        {isPlaying ? (
          <PauseIcon className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
        ) : (
          <PlayIcon className="h-5 w-5 translate-x-[1px] sm:h-5.5 sm:w-5.5" />
        )}
      </button>

      <IntroSection />
      <CountdownSection />
      <VenueSection />
      <GallerySection />
      <RSVPSection />
    </div>
  );
}

function ExitIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M15 4H7a2 2 0 00-2 2v12a2 2 0 002 2h8M10 12h11m0 0l-3.5-3.5M21 12l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}