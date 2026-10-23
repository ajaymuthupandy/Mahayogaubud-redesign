import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Villas from "@/components/Villas";
import StayPlanner from "@/components/StayPlanner";
import Gallery from "@/components/Gallery";
import Spa from "@/components/Spa";
import Eatery from "@/components/Eatery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Villas />
        <StayPlanner />
        <Gallery />
        <Spa />
        <Eatery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
