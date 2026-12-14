import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { COMPANY } from "@/data/constants";
import { TEL_HREF } from "@/data/site";
import { Accent, SmartLink, plain } from "@/components/site/Shared";
import fallbackImage from "@/assets/cullinan-mountain-road.webp";
import type { HeroData } from "@/types";

export interface Crumb {
  name: string;
  /** Omit on the last crumb (the page itself). */
  href?: string;
}

interface PageHeroProps {
  data: HeroData;
  /** Breadcrumb trail; defaults to Home / the page's tagline. */
  crumbs?: Crumb[];
  /** Guides: slightly smaller title. */
  article?: boolean;
  /** Replaces the description and buttons on the right (guides show a byline there). */
  side?: ReactNode;
  /** False hides the two buttons. */
  cta?: boolean;
  /** CSS object-position for the photo when the default centre crop cuts off faces, e.g. "50% 0%". */
  imagePosition?: string;
  /**
   * A muted, looping video laid over one panel of a 16:9 photo triptych. left and width are
   * percentages of the photo's width. Needs imagePosition "50% 0%" so the panel stays put.
   */
  video?: { src: string; left: number; width: number };
}

/**
 * The video layer: a 16:9 box sized and placed exactly like the photo under it
 * (object-fit cover, top-centre), with the video over one panel. It starts after
 * the page has loaded and is skipped for reduced motion or data saving, so the
 * photo panel under it shows instead. Fades in once it is actually playing.
 */
const PanelVideo = ({ src, left, width }: NonNullable<PageHeroProps["video"]>) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (reduced || conn?.saveData || /2g|3g/.test(conn?.effectiveType || "")) return;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      el.muted = true;
      el.src = src;
      el.addEventListener("playing", () => setReady(true), { once: true });
      el.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
    const timer = setTimeout(start, 2500);
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, [src]);

  return (
    <div className="phero__vbox" aria-hidden="true">
      <video
        ref={ref}
        className={ready ? "is-ready" : undefined}
        style={{ "--l": `${left}%`, "--w": `${width}%` } as CSSProperties}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
      />
    </div>
  );
};

/**
 * Interior page header, as on summitblackcar.com: the photo fills the width,
 * darkened toward the bottom, and the text sits on it. From 1100 px the
 * breadcrumbs are at the top, the title on the left and the description and
 * buttons on the right, both on the bottom edge of the photo; on phones a strip
 * of photo shows under the menu bar, then the text.
 *
 * The words inside {{ }} in a headline take the gold accent.
 */
const PageHero = ({ data, crumbs, article = false, side, cta = true, imagePosition, video }: PageHeroProps) => {
  const image = data.bgImage || data.image || fallbackImage;
  const trail: Crumb[] = crumbs || [{ name: "Home", href: "/" }, { name: data.tagline }];
  const primary = { label: data.ctaLabel || "Instant Quote", href: data.ctaLink || "#booking" };
  const secondary = data.secondaryCta
    ? { label: data.secondaryCta.label, href: data.secondaryCta.link }
    : { label: `Call ${COMPANY.phoneDisplay}`, href: TEL_HREF };

  return (
    <section className={`phero${article ? " phero--article" : ""}`}>
      <div className="phero__media">
        <img
          src={image}
          alt={plain(data.headline)}
          decoding="async"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          {...{ fetchpriority: "high" }}
        />
        {video && <PanelVideo {...video} />}
      </div>
      <div className="wrap phero__in">
        {trail.length > 1 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {trail.map((c, i) =>
              i < trail.length - 1 && c.href ? (
                <span key={c.name} style={{ display: "contents" }}>
                  <Link to={c.href}>{c.name}</Link>
                  <span aria-hidden="true">/</span>
                </span>
              ) : (
                <span key={c.name} aria-current="page">
                  {c.name}
                </span>
              ),
            )}
          </nav>
        )}
        <div className="phero__grid">
          <div className="phero__head">
            <p className="eyebrow">{data.tagline}</p>
            <h1>
              <Accent text={data.headline} />
            </h1>
          </div>
          <div className="phero__side">
            {side ?? (
              <>
                {data.description && <p className="phero__lede">{data.description}</p>}
                {cta && (
                  <div className="btns">
                    <SmartLink className="btn btn--brass" href={primary.href}>
                      <span>{primary.label}</span>
                    </SmartLink>
                    <SmartLink className="btn btn--line" href={secondary.href}>
                      <span>{secondary.label}</span>
                    </SmartLink>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
