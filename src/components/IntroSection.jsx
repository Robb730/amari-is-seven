import Section from "./Section";

export default function IntroSection() {
  return (
    <Section
      id="intro"
      imageSrc="/images/intro.webp"
      imageSrcDesktop="/images/intro-desktop.webp"
      imageAlt="Amari's 7th Birthday"
      placeholderFile="intro.webp"
      placeholderFileDesktop="intro-desktop.webp"
      overlayPosition="none"
    />
  );
}