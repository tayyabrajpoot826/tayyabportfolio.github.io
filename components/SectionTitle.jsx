import { Icon } from "./Icons";

export default function SectionTitle({ label, children, className = "", ...props }) {
  return (
    <div className={`section-title ${className}`.trim()} {...props}>
      <p className="section-label">
        <Icon name="star" />
        {label}
      </p>
      <h2 className="section-heading">{children}</h2>
    </div>
  );
}
