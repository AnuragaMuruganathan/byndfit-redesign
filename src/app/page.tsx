import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Train from "@/components/Train";
import Recovery from "@/components/Recovery";
import Passes from "@/components/Passes";
import Gallery from "@/components/Gallery";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-lime focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Train />
        <Recovery />
        <Passes />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
