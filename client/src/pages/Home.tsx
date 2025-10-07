import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HomeSection from "@/components/HomeSection";
import Latitude17 from "@/components/Latitude17";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <HomeSection />
      <Latitude17 />
      <Footer />
    </div>
  );
}
