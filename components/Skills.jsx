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
          <SectionTitle label="professional skills of me" data-reveal="fade-left">
            professional skill
          </SectionTitle>
          <p>
            I am a highly skilled and passionate Shopify &amp; WordPress Developer with strong expertise
            in building modern, responsive, and conversion-focused websites. I specialize in custom theme
            development, advanced customization, performance optimization, and creating seamless user
            experiences for eCommerce and business websites. With hands-on experience in Shopify,
            WooCommerce, Elementor, Liquid, HTML, CSS, JavaScript, PHP, and Laravel, I develop scalable
            and visually engaging solutions tailored to client needs.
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
