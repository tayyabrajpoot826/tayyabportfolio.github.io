import { skillGroups, skills } from "@/data/site";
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
          <SectionTitle label="What I work with" data-reveal="fade-left">
            professional skills
          </SectionTitle>
          <p>
            I work across traditional and Headless Shopify, WordPress, Webflow, Squarespace, and custom-coded
            websites, with growing full-stack capability in PHP, JavaScript, and React.
          </p>
          <dl className="skills-groups">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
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
