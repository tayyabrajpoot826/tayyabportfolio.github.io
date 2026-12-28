import { Icon } from "./Icons";

const COPIES = 4;

export default function Marquee({ items, direction = "left" }) {
  return (
    <div className={`marquee marquee-${direction}`}>
      <div className="marquee-track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {items.map((item) => (
              <li key={item}>
                {item}
                <Icon name="star" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
