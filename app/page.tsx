import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { Comparison } from "@/components/comparison";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { Pricing } from "@/components/pricing";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Services />
      <Projects />
      <Comparison />
      {/* <Testimonials /> */}
      {/* <Pricing /> */}
      {/* <FAQ /> */}
      <Contact />
      <Footer />
    </>
  );
}
