import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import About from "../components/About";

export default function Home() {
  return (
    <div className="font-[DM_Sans] bg-[#fef7ff]">
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Reviews />
    </div>
  );
}
