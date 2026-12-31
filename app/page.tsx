import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Experience />
        {/* Next: <Projects />, <About /> */}
      </main>
    </>
  );
}
