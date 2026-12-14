import { marqueeItems } from "@/data/site";

/**
 * Scrolling strip under the headers: the list twice, sliding by half its width for a seamless loop.
 * Pages may pass their own items (the photographer page does); the default is the site-wide list.
 */
const Marquee = ({ items = marqueeItems, label = "VIP Aspen at a glance" }: { items?: string[]; label?: string }) => (
  <div className="marquee" aria-label={label}>
    <div className="marquee__track">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default Marquee;
