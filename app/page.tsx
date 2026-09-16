import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="bg-paper">
        <Hero />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
