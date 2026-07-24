import Section from "./Section";

export default function IntroSection() {
  return (
    <Section
      id="intro"
      imageSrc="/images/intro.svg"
      imageSrcDesktop="/images/intro-desktop.svg"
      imageAlt="Amari's 7th Birthday"
      placeholderFile="intro.svg"
      placeholderFileDesktop="intro-desktop.svg"
      overlayPosition="none"
    />
  );
}