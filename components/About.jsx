import Image from "next/image";
import { shopifyProjects, wordpressProjects } from "@/data/projects";
import { facts } from "@/data/site";
import badge from "@/public/images/about-me-badge.png";
import { Icon } from "./Icons";
import SectionTitle from "./SectionTitle";

const stats = {
  projects: { value: shopifyProjects.length + wordpressProjects.length, label: "Featured Projects" },
  years: { value: "2024", label: "Working Since" },
  tools: { value: "4", label: "Website Platforms" },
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
          <SectionTitle label="About Me" data-reveal="fade-left">
            <span className="highlight">SHOPIFY &amp; WORDPRESS</span> SITES BUILT TO CONVERT AND EASY TO MANAGE
          </SectionTitle>
          <div className="about-intro" data-reveal="fade-up">
            <p>
              I&apos;m a developer in Lahore, Pakistan, with nearly 3 years of professional experience. I take
              Shopify and WordPress projects for local and international clients from requirements through
              development, testing, and handover.
            </p>
            <p>
              On Shopify, I work with Liquid, Online Store 2.0, and Headless builds on the Storefront and Admin APIs.
              My recent work includes AI chatbots for Shopify stores. On WordPress, I use ACF, WooCommerce, and custom
              PHP templates so clients can manage their own content. I also deliver sites in Webflow and Squarespace.
            </p>
            <p>
              When a project needs more than a platform offers, I build custom-coded websites with their own admin
              dashboards, so they stay just as easy to manage.
            </p>
          </div>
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
