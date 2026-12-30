import Image from "next/image";
import portrait from "@/public/images/portrait.webp";
import { ArrowBadge, Icon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-badge">
            <Icon name="dot" />
            Available for Work
          </p>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-name">Muhammad Tayyab</span>
          </h1>
          <p className="hero-role">Shopify &amp; WordPress Developer</p>
          <ul className="hero-skills">
            {["Headless Shopify", "Custom Websites", "Webflow", "React", "AI Chatbots"].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <p className="hero-intro">
            I build conversion-focused online stores and business websites, from Shopify themes and
            WordPress sites to fully custom-coded websites with their own admin dashboards.
          </p>
          <div className="hero-buttons">
            <a className="button button-primary" href="#projects">
              View Projects
              <ArrowBadge />
            </a>
            <a className="button button-outline" href="#contact">
              Contact Me
              <Icon name="send" />
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src={portrait}
            alt="Portrait of Muhammad Tayyab"
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1366px) 40vw, 528px"
            quality={85}
            preload
          />
        </div>
      </div>
    </section>
  );
}
