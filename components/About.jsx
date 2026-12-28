import Image from "next/image";
import { facts } from "@/data/site";
import badge from "@/public/images/about-me-badge.png";
import { Icon } from "./Icons";
import SectionTitle from "./SectionTitle";

const stats = {
  projects: { value: "Live", label: "Shopify & WordPress Projects" },
  years: { value: "~3", label: "Years Experience" },
  tools: { value: "10+", label: "Tools & Platforms" },
};

function Stat({ value, label, ...props }) {
  return (
    <div className="stat" {...props}>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <a className="about-badge" href="#about" aria-label="Scroll to About me" data-reveal="fade-up">
        <Image src={badge} alt="" sizes="246px" quality={85} loading="eager" />
      </a>
      <div className="about-inner">
        <div className="about-text">
          <SectionTitle label="Introduction of Myself" data-reveal="fade-left">
            I&apos;M A <span className="highlight">SHOPIFY &amp; WORDPRESS DEVELOPER</span> CONNECTING BRANDS TO
            PEOPLE THROUGH THE INTERNET
          </SectionTitle>
          <p className="about-intro" data-reveal="fade-up">
            A passionate Shopify &amp; WordPress developer, adept at building dynamic, high-performing websites
            with a focus on functionality, aesthetics, and seamless user experience. My expertise lies in custom
            theme development, advanced coding solutions, and optimizing eCommerce platforms for scalability and
            efficiency. With a keen eye for detail and a commitment to industry best practices, I deliver tailored
            solutions that enhance brand presence and drive business growth.
          </p>
          <dl className="about-facts">
            {facts.map((fact) => (
              <div key={fact.label} data-reveal="fade-up" style={{ animationDelay: `${fact.delay}ms` }}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-stats">
          <Stat {...stats.projects} data-reveal="fade-down" />
          <div className="about-stats-row">
            <Stat {...stats.years} data-reveal="fade-up" />
            <Stat {...stats.tools} data-reveal="fade-up" />
          </div>
          <div className="about-star" data-reveal="zoom-in">
            <Icon name="star" />
          </div>
        </div>
      </div>
    </section>
  );
}
