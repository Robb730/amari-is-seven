import IntroSection from "./components/IntroSection";
import CountdownSection from "./components/CountdownSection";
import VenueSection from "./components/VenueSection";
import GallerySection from "./components/GallerySection";
import RSVPSection from "./components/RSVPSection";

export default function App() {
  return (
    <div className="w-full">
      <IntroSection />
      <CountdownSection />
      <VenueSection />
      <GallerySection />
      <RSVPSection />
    </div>
  );
}