import { site } from "@/data/site";

/** Intro that plays once while the page appears. It is CSS only, so it never waits for a script. */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-panel" />
      <div className="preloader-panel" />
      <div className="preloader-panel" />
      <div className="preloader-content">
        <div className="preloader-spinner" />
        <div className="preloader-name">
          {[...site.name.replace(" ", "")].map((letter, i) => (
            <span key={i}>{letter.toUpperCase()}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
