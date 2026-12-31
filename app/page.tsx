import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        {/* Next: <About /> */}
      </main>
    </>
  );
}
