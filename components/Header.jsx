"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import logo from "@/public/images/logo.png";
import { Icon } from "./Icons";

export default function Header() {
  const [isSticky, setSticky] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // "mobile", "side" or null
  const close = () => setOpenMenu(null);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 95);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (event) => event.key === "Escape" && setOpenMenu(null);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu]);

  return (
    <header className="header">
      <div className={isSticky ? "header-bar is-sticky" : "header-bar"}>
        <div className="header-inner">
          <a className="header-logo" href="#home" aria-label={site.name}>
            <Image src={logo} alt="" sizes="145px" quality={85} preload />
          </a>

          <nav className="header-nav" aria-label="Main">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="menu-button"
            aria-label="Open menu"
            aria-expanded={openMenu === "mobile"}
            onClick={() => setOpenMenu("mobile")}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="header-actions">
            <button
              type="button"
              className="side-panel-button"
              aria-label="Open side panel"
              aria-expanded={openMenu === "side"}
              onClick={() => setOpenMenu("side")}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <div className={openMenu === "mobile" ? "mobile-menu is-open" : "mobile-menu"}>
        <div className="mobile-menu-overlay" onClick={close} />
        <div className="mobile-menu-panel">
          <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={close}>
            <Icon name="close" />
          </button>
          <p className="mobile-menu-title">Tayyab</p>
          <ul className="mobile-menu-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={openMenu === "side" ? "side-panel is-open" : "side-panel"}>
        <div className="side-panel-overlay" onClick={close} />
        <aside className="side-panel-content">
          <button type="button" className="side-panel-close" aria-label="Close side panel" onClick={close}>
            <Icon name="close" />
          </button>
          <Image className="side-panel-logo" src={logo} alt="" sizes="220px" quality={85} />
          <p className="side-panel-name">MUHAMMAD TAYYAB</p>
          <p className="side-panel-text">
            Transforming ideas into exceptional digital experiences through cutting-edge technologies and
            innovative solutions
          </p>
          <ul className="side-panel-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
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
                +923085197308
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </header>
  );
}
