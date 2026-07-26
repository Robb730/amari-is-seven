// components/GallerySection.jsx
import { useState, useEffect, useCallback, useRef } from "react";
import { eventDetails } from "../data/eventDetails";
import { cld } from "../utils/cloudinary";

export default function GallerySection() {
  const { childName, gallery = [] } = eventDetails;
  const [failedIds, setFailedIds] = useState(() => new Set());
  const [activeIndex, setActiveIndex] = useState(null);

  const markFailed = (publicId) =>
    setFailedIds((prev) => new Set(prev).add(publicId));

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const step = useCallback(
    (delta) => {
      if (activeIndex === null) return;
      setActiveIndex((i) => (i + delta + gallery.length) % gallery.length);
    },
    [activeIndex, gallery.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeLightbox, step]);

  // Preload the neighboring full-res images so arrow navigation feels instant.
  useEffect(() => {
    if (activeIndex === null || gallery.length === 0) return;
    const neighbors = [
      (activeIndex + 1) % gallery.length,
      (activeIndex - 1 + gallery.length) % gallery.length,
    ];
    const preloaders = neighbors.map((i) => {
      const img = new Image();
      img.src = cld(gallery[i].publicId, { width: 1600 });
      return img;
    });
    return () => {
      preloaders.forEach((img) => {
        img.src = "";
      });
    };
  }, [activeIndex, gallery]);

  return (
    <section
      id="gallery"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#7A2E17] via-[#8F3A1E] to-[#C9622E] px-4 py-12 sm:px-6 sm:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23FFFFFF'%3E%3Cellipse cx='30' cy='36' rx='4.5' ry='6'/%3E%3Cellipse cx='40' cy='31' rx='4.5' ry='6.5'/%3E%3Cellipse cx='50' cy='36' rx='4.5' ry='6'/%3E%3Cellipse cx='40' cy='48' rx='9' ry='8'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col items-center gap-2 text-center sm:mb-10">
          <div className="flex items-center gap-2.5">
            <PawIcon className="h-4 w-4 text-[#F4B860]" />
            <p
              className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F4B860]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Paw-trait gallery
            </p>
            <PawIcon className="h-4 w-4 text-[#F4B860]" />
          </div>
          <h2
            className="text-2xl font-semibold text-[#FFF4E8] sm:text-3xl"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Sneak peeks of {childName}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {gallery.map((photo, i) => {
            const isLandscape = photo.orientation === "landscape";
            const failed = failedIds.has(photo.publicId);
            return (
              <button
                key={photo.publicId}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View photo ${i + 1} of ${childName} full size`}
                className={`group relative overflow-hidden rounded-xl border border-white/15 shadow-[0_2px_0_0_rgba(0,0,0,0.15)] transition-transform duration-200 active:scale-[0.97] ${
                  isLandscape ? "col-span-2 aspect-[16/10]" : "aspect-[3/4]"
                }`}
              >
                {!failed ? (
                  <img
                    src={cld(photo.publicId, { width: 500 })}
                    alt={`${childName}'s photoshoot, photo ${i + 1}`}
                    onError={() => markFailed(photo.publicId)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    draggable={false}
                    loading="lazy"
                  />
                ) : (
                  <GalleryPlaceholder index={i} isLandscape={isLandscape} />
                )}
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/10" />
              </button>
            );
          })}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          photo={gallery[activeIndex]}
          index={activeIndex}
          total={gallery.length}
          failed={failedIds.has(gallery[activeIndex].publicId)}
          onClose={closeLightbox}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          childName={childName}
        />
      )}
    </section>
  );
}

function Lightbox({ photo, index, total, failed, onClose, onPrev, onNext, childName }) {
  // Track load state per-photo so switching photos always re-shows the
  // blurred placeholder until the new full-res image is ready.
  const [loaded, setLoaded] = useState(false);
  // If the image is taking unusually long (slow connection, CDN hiccup),
  // show a spinner instead of leaving the user staring at a blur forever.
  const [showSpinner, setShowSpinner] = useState(false);
  const currentIdRef = useRef(photo.publicId);

  useEffect(() => {
    if (currentIdRef.current !== photo.publicId) {
      currentIdRef.current = photo.publicId;
      setLoaded(false);
    }
  }, [photo.publicId]);

  useEffect(() => {
    if (loaded) {
      setShowSpinner(false);
      return;
    }
    const t = setTimeout(() => setShowSpinner(true), 900);
    return () => clearTimeout(t);
  }, [loaded, photo.publicId]);

  const isLandscape = photo.orientation === "landscape";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-3 py-6 sm:px-4 sm:py-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-90 active:bg-white/25 sm:right-4 sm:top-4 sm:h-9 sm:w-9"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 sm:h-4 sm:w-4">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
        className="absolute left-1 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-90 active:bg-white/25 sm:left-4 sm:h-11 sm:w-11"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 sm:h-5 sm:w-5">
          <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
        className="absolute right-1 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-90 active:bg-white/25 sm:right-4 sm:h-11 sm:w-11"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 sm:h-5 sm:w-5">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className="relative z-10 flex max-h-full max-w-full flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {!failed ? (
          <div
            className={`relative flex max-h-[76vh] max-w-full items-center justify-center overflow-hidden rounded-lg sm:max-h-[80vh] ${
              isLandscape ? "aspect-[16/10] w-[86vw] sm:w-[80vw] lg:w-[70vw]" : ""
            }`}
          >
            {/* Tiny blurred placeholder shows instantly while the full-res
                image streams in, so the photo feels fast even on slow links. */}
            <img
              src={cld(photo.publicId, { width: 40 })}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full scale-105 object-contain blur-lg transition-opacity duration-300 ${
                loaded ? "opacity-0" : "opacity-100"
              }`}
            />
            {showSpinner && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-white/25 border-t-white/90" />
              </div>
            )}
            <img
              key={photo.publicId}
              src={cld(photo.publicId, { width: 1600 })}
              alt={`${childName}'s photoshoot, photo ${index + 1}`}
              onLoad={() => setLoaded(true)}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className={`relative max-h-[76vh] max-w-full rounded-lg object-contain transition-opacity duration-300 sm:max-h-[80vh] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        ) : (
          <div className="flex h-64 w-64 items-center justify-center rounded-lg bg-white/10 text-cream/70">
            Image not found
          </div>
        )}
        <p
          className="text-xs font-medium text-white/60"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {index + 1} / {total}
        </p>
      </div>
    </div>
  );
}

function GalleryPlaceholder({ index, isLandscape }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-white/25 bg-gradient-to-br from-chase to-chase-dark px-2 text-center text-cream">
      <span className="text-2xl" aria-hidden="true">🐾</span>
      <p className="font-display text-[11px] font-bold sm:text-xs">Photo {index + 1}</p>
      <p className="text-[9px] text-cream/70 sm:text-[10px]">
        {isLandscape ? "1600 × 1000" : "1080 × 1440"}
      </p>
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