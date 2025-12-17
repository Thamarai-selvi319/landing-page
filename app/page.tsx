import Header from "../components/header";
import Footer from "../components/footer";
import Video from "../components/video";
import Card from "../components/card";
import Image from "../components/image";
import Loop from "../components/loop";
import About from "../components/about";
import SustainabilitySection from "../components/SustainabilitySection";
import Lotu from "../components/lotu";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <Video />
      <Card />
      <Image />
      <div className="my-10">
        <Loop />
      </div>

      <About />
      <div className="max-w-10xl mx-auto w-full px-6">
        <div className="border-t border-gray-200 my-1"></div>
      </div>

      <SustainabilitySection />
      <Lotu />

      <main className="flex-grow"></main>
      <Footer />
    </div>
  );
}
