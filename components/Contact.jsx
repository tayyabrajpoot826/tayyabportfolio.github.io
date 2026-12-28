import { achievements } from "@/data/site";
import FormspreeForm from "./FormspreeForm";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-form" data-reveal="fade-up">
          <SectionTitle label="Applied for Work">
            MY WORK GOT <span className="highlight">RESULTS</span> FOR EVERY CLIENT
          </SectionTitle>
          <FormspreeForm buttonLabel="SUBMIT" aria-label="Contact form">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" placeholder="Name" autoComplete="name" />
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
            />
            <label htmlFor="contact-number">Number</label>
            <input id="contact-number" name="number" type="tel" placeholder="Number" autoComplete="tel" required />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="4" />
          </FormspreeForm>
        </div>
        <ul className="achievements" data-reveal="fade-up">
          {achievements.map((item) => (
            <li className="achievement" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
