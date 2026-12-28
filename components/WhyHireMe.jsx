import Image from "next/image";
import { reasons } from "@/data/site";
import serviceIcon from "@/public/images/service-icon.webp";
import { Icon } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function WhyHireMe() {
  return (
    <section className="why-hire-me" id="why-hire-me">
      <SectionTitle label="Why hire Me" data-reveal="fade-up">
        WHAT SETS ME APART
      </SectionTitle>
      {reasons.map((reason) => (
        <article className="reason" key={reason.title} data-reveal="fade-up">
          <div className="reason-title">
            <div className="reason-icon">
              <Image src={serviceIcon} alt="" unoptimized />
            </div>
            <h3>{reason.title}</h3>
          </div>
          <p className="reason-text">{reason.text}</p>
          <ul className="reason-points">
            {reason.points.map((point) => (
              <li key={point}>
                <Icon name="star" />
                {point}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
