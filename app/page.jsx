import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Preloader from "@/components/Preloader";
import Projects from "@/components/Projects";
import RevealOnScroll from "@/components/RevealOnScroll";
import Skills from "@/components/Skills";
import WhyHireMe from "@/components/WhyHireMe";
import { shopifyProjects, wordpressProjects } from "@/data/projects";
import { services, tools } from "@/data/site";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="home">
        <Hero />
        <About />
        <Marquee items={services} />
        <Experience />
        <WhyHireMe />
        <Skills />
        <Marquee items={tools} direction="right" />
        <Projects id="projects" title="EXPLORE MY SHOPIFY PROJECTS" projects={shopifyProjects} />
        <Projects
          id="wordpress-projects"
          title="EXPLORE MY WORDPRESS & SQUARESPACE PROJECTS"
          projects={wordpressProjects}
        />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <GridLines />
      <RevealOnScroll />
    </>
  );
}
