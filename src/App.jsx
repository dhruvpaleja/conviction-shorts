import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Gap, Ads, Hooks, Plan, Role, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top" className="pt-[96px]">
        <Hero />
        <Marquee />
        <Gap />
        <Ads />
        <Hooks />
        <Plan />
        <Role />
        <Final />
      </main>
    </>
  );
}
