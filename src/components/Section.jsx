import { useState, useEffect, useRef } from "react";
import { useIsDesktop } from "../hooks/useIsDesktop";

export default function Section({
  id,
  imageSrc,
  imageSrcDesktop,
  imageAlt,
  placeholderFile,
  placeholderFileDesktop,
  displayMode = "hero",
  overlayPosition = "bottom",
  imagePosition = "center",
  contentPosition = "below",
  overlayAlign = "corner",
  children,
}) {
  const isDesktop = useIsDesktop();
  const [imgFailed, setImgFailed] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const overlayTriggerRef = useRef(null);

  const activeSrc = isDesktop && imageSrcDesktop ? imageSrcDesktop : imageSrc;
  const activeFile =
    isDesktop && placeholderFileDesktop ? placeholderFileDesktop : placeholderFile;

  useEffect(() => {
    setImgFailed(false);
  }, [activeSrc]);

  useEffect(() => {
    if (displayMode !== "flow" || contentPosition !== "overlay") return;
    const el = overlayTriggerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isRevealed) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayMode, contentPosition]);

  if (displayMode === "flow") {
    const image = !imgFailed ? (
      <img
        key={activeSrc}
        src={activeSrc}
        alt={imageAlt}
        onError={() => setImgFailed(true)}
        className="block w-full object-contain"
        draggable={false}
      />
    ) : (
      <FlowPlaceholder file={activeFile} label={imageAlt} isDesktop={isDesktop} />
    );

    const overlayWrapperClass =
      overlayAlign === "center"
        ? "absolute inset-0 flex items-center justify-center px-4"
        : "absolute bottom-[6%] right-4 flex justify-end sm:right-6";

    return (
      <section id={id} className="relative w-full bg-slate-900">
        {children && contentPosition === "above" && (
          <div className="flex w-full flex-col items-center gap-4 px-6 py-8 sm:px-10">
            {children}
          </div>
        )}

        <div
          className="relative"
          ref={displayMode === "flow" && contentPosition === "overlay" ? overlayTriggerRef : undefined}
        >
          {image}

          {children && contentPosition === "overlay" && (
            <div className={overlayWrapperClass}>
              {typeof children === "function" ? children(isRevealed) : children}
            </div>
          )}
        </div>

        {children && contentPosition === "below" && (
          <div className="flex w-full flex-col items-center gap-4 px-6 py-8 sm:px-10">
            {children}
          </div>
        )}
      </section>
    );
  }

  const overlayAlignClass =
    overlayPosition === "center"
      ? "items-center justify-center text-center"
      : "items-end justify-center";

  const objectPositionClass =
    imagePosition === "top"
      ? "object-top"
      : imagePosition === "bottom"
      ? "object-bottom"
      : "object-center";

  return (
    <section
      id={id}
      className="relative min-h-dvh w-full overflow-hidden bg-slate-900"
    >
      {!imgFailed ? (
        <img
          key={activeSrc}
          src={activeSrc}
          alt={imageAlt}
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${objectPositionClass}`}
          draggable={false}
        />
      ) : (
        <ImagePlaceholder file={activeFile} label={imageAlt} isDesktop={isDesktop} />
      )}

      {overlayPosition !== "none" && children && (
        <div
          className={`relative mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-4 px-6 pb-10 pt-6 sm:px-10 sm:pb-14 ${overlayAlignClass}`}
        >
          {children}
        </div>
      )}
    </section>
  );
}

function ImagePlaceholder({ file, label, isDesktop }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-4 border-dashed border-white/30 bg-gradient-to-br from-chase to-chase-dark px-6 text-center text-cream">
      <span className="text-4xl" aria-hidden="true">🐾</span>
      <p className="font-display text-xl font-bold sm:text-2xl">{label}</p>
      <p className="max-w-xs text-sm text-cream/80">
        Add your image to{" "}
        <code className="rounded bg-black/30 px-1.5 py-0.5">public/images/{file}</code>
      </p>
      <p className="text-xs text-cream/60">
        Recommended: {isDesktop ? "1920 × 1080 landscape" : "1080 × 1920 portrait"}
      </p>
    </div>
  );
}

function FlowPlaceholder({ file, label, isDesktop }) {
  return (
    <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 border-4 border-dashed border-white/30 bg-gradient-to-br from-chase to-chase-dark px-6 text-center text-cream">
      <span className="text-4xl" aria-hidden="true">🐾</span>
      <p className="font-display text-xl font-bold sm:text-2xl">{label}</p>
      <p className="max-w-xs text-sm text-cream/80">
        Add your image to{" "}
        <code className="rounded bg-black/30 px-1.5 py-0.5">public/images/{file}</code>
      </p>
      <p className="text-xs text-cream/60">
        Recommended: {isDesktop ? "1920 × 1080 landscape" : "1080 × 1920 portrait"}
      </p>
    </div>
  );
}