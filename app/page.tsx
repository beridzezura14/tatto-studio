import ArtistSection from "./components/ArtistSection";
import BookingSection from "./components/BookingSection";
import FAQSection from "./components/FAQSection";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import StylesSection from "./components/StylesSection";


export default function Home() {
  return (
    <div>
        <Hero />
        <SelectedWork />
        <ArtistSection />
        <StylesSection />
        <BookingSection />
        <FAQSection />
    </div>
  );
}
