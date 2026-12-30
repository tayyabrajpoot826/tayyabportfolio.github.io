import { study, work } from "@/data/site";
import { Icon } from "./Icons";
import SectionTitle from "./SectionTitle";

function Timeline({ columns, ...props }) {
  return (
    <div className="timeline" {...props}>
      {columns.map((items, i) => (
        <ol className="timeline-column" key={i}>
          {items.map((item) => (
            <li className="timeline-item" key={item.period}>
              <p className="timeline-period">
                <Icon name="calendar" />
                {item.period}
              </p>
              <h4 className="timeline-title">{item.title}</h4>
              <p className="timeline-place">{item.place}</p>
              {item.text && <p className="timeline-text">{item.text}</p>}
              <span className="timeline-arrow">
                <Icon name="arrowRight" />
              </span>
            </li>
          ))}
        </ol>
      ))}
      <div className="timeline-line" aria-hidden="true">
        {columns[0].map((item) => (
          <span key={item.period} />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="experience" id="study-work">
      <SectionTitle label="My Experience">work &amp; Education</SectionTitle>
      <div className="experience-columns">
        <div className="experience-work">
          <div className="experience-heading" data-reveal="fade-up">
            <h3>WORK</h3>
            <Icon name="arrowUp" />
          </div>
          <Timeline columns={work} data-reveal="fade-left" />
        </div>
        <div className="experience-study">
          <div className="experience-heading" data-reveal="fade-down">
            <h3>study</h3>
            <Icon name="arrowDown" />
          </div>
          <Timeline columns={study} data-reveal="fade-right" />
        </div>
      </div>
    </section>
  );
}
