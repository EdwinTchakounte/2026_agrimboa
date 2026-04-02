import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Roles from "@/components/Roles";
import Features from "@/components/Features";
import Diaspora from "@/components/Diaspora";
import Impact from "@/components/Impact";
import Technology from "@/components/Technology";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Roles />
      <Features />
      <Diaspora />
      <Impact />
      <Technology />
      <Team />
      <CTA />
      <Footer />
    </main>
  );
}
