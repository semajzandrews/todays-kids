import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Collections from "./components/Collections";
import Story from "./components/Story";
import Sizes from "./components/Sizes";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import CallPill from "./components/CallPill";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Collections />
        <Story />
        <Sizes />
        <Visit />
      </main>
      <Footer />
      <CallPill />
    </>
  );
}
