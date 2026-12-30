import Image from "next/image";
import { navLinks, site, socialLinks } from "@/data/site";
import logo from "@/public/images/logo.png";
import FormspreeForm from "./FormspreeForm";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-inner">
          <div className="footer-logo" data-reveal="fade-up">
            <Image
              src={logo}
              alt={site.name}
              sizes="(max-width: 767px) calc(100vw - 30px), (max-width: 1024px) 850px, 274px"
              quality={85}
            />
          </div>
          <nav className="footer-links" aria-label="Footer" data-reveal="fade-up">
            <h2>Quick Links</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-contact" data-reveal="fade-up">
            <h2>Contact</h2>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${site.email}`}>
                  <Icon name="envelope" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href="tel:+923085197308">
                  <Icon name="phone" />
                  <strong>+92 308 5197308</strong>
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-form" data-reveal="fade-up">
            <h2>Any Queries?</h2>
            <p>Send me your email, and I’ll get back to you very soon.</p>
            <FormspreeForm buttonLabel="SEND NOW" aria-label="Email form">
              <label htmlFor="footer-email">Email</label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                required
              />
            </FormspreeForm>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p data-reveal="fade-left">Copyright © 2026 Muhammad Tayyab. All Rights Reserved</p>
        <ul data-reveal="fade-right">
          {socialLinks
            .filter((link) => link.href)
            .map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </footer>
  );
}
