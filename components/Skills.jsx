import { skills } from "@/data/site";
import { AcfIcon, Icon, ShopifyIcon } from "./Icons";
import SectionTitle from "./SectionTitle";

function SkillIcon({ name }) {
  if (name === "shopify") return <ShopifyIcon />;
  if (name === "acf") return <AcfIcon />;
  return <Icon name={name} />;
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-inner">
        <div className="skills-text">
          <SectionTitle label="My professional skills" data-reveal="fade-left">
            professional skills
          </SectionTitle>
          <p>
            I am a Shopify &amp; WordPress Developer with nearly 3 years of professional experience
            building responsive, conversion-focused eCommerce and business websites. I work across
            traditional and Headless Shopify, using Liquid, Online Store 2.0, Metafields,
            Metaobjects, the Storefront and Admin APIs, and webhooks, along with AI chatbots and
            storefront automation. I also build with WooCommerce, Elementor, Webflow, Squarespace,
            PHP, JavaScript (ES6+), and React.
          </p>
          <p>
            My expertise includes custom Shopify sections, dynamic product functionality, WooCommerce
            customization, speed optimization, responsive UI/UX implementation, API integrations, and
            fully dynamic WordPress development using ACF and custom post types. I focus on writing
            clean, maintainable code while ensuring high performance, mobile responsiveness, SEO-friendly
            structure, and smooth functionality across all devices.
          </p>
          <p>
            I am dedicated to delivering professional, high-quality digital experiences that help
            businesses grow, improve conversions, and establish a strong online presence.
          </p>
        </div>
        <ul className="skills-list">
          {skills.map((skill) => (
            <li className="skill" key={skill.name} data-reveal="fade-up">
              <span className="skill-icon">
                <SkillIcon name={skill.icon} />
              </span>
              <h3 className="skill-name">{skill.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
