import { inquiryTypes, site } from "@/data/site";
import FormspreeForm from "./FormspreeForm";
import { Icon } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-form" data-reveal="fade-up">
          <SectionTitle label="Get in Touch">
            LET&apos;S <span className="highlight">WORK</span> TOGETHER
          </SectionTitle>
          <p className="contact-intro">
            Have a project or a role in mind? Send me the details and I&apos;ll reply by email.
          </p>
          <FormspreeForm buttonLabel="Send Message" aria-label="Contact form">
            <input type="hidden" name="_subject" value="New message from your portfolio" />
            <div className="form-row">
              <div>
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-number">Phone (optional)</label>
                <input
                  id="contact-number"
                  name="number"
                  type="tel"
                  placeholder="Include your country code"
                  autoComplete="tel"
                />
              </div>
              <div>
                <label htmlFor="contact-type">What do you need?</label>
                <select id="contact-type" name="inquiry" defaultValue="" required>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {inquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me about your project or role"
              required
            />
          </FormspreeForm>
        </div>
        <div className="contact-details" data-reveal="fade-up">
          <h3>Contact details</h3>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+923085197308">+92 308 5197308</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Lahore, Pakistan</dd>
            </div>
            <div>
              <dt>Work setup</dt>
              <dd>Onsite, hybrid, or remote</dd>
            </div>
          </dl>
          <h3>Helpful to include</h3>
          <ul>
            {["Your current website or store link", "What you want built, fixed, or improved", "Your timeline and budget range"].map(
              (tip) => (
                <li key={tip}>
                  <Icon name="star" />
                  {tip}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
