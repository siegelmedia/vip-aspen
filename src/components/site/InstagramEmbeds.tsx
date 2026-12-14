import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const EMBED_SCRIPT = "https://www.instagram.com/embed.js";

/** Instagram's own embed markup; embed.js swaps it for the player. Without JS it stays a plain link. */
const embedHtml = (url: string, label: string) =>
  `<blockquote class="instagram-media" data-instgrm-permalink="${url}?utm_source=ig_embed" data-instgrm-version="14">` +
  `<a href="${url}?utm_source=ig_embed" target="_blank" rel="noopener noreferrer">${label}</a></blockquote>`;

let scriptPromise: Promise<void> | undefined;
const loadScript = () => {
  if (window.instgrm) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = EMBED_SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Instagram embed script failed to load"));
    document.body.appendChild(s);
  });
  return scriptPromise;
};

/**
 * Official Instagram post embeds, loaded only when the block scrolls near the
 * screen so Instagram's script never slows the first paint. Each post sits in
 * a div React does not manage (innerHTML), because embed.js replaces the
 * markup with an iframe after hydration.
 */
const InstagramEmbeds = ({ posts }: { posts: { url: string; label: string }[] }) => {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const run = () =>
      loadScript()
        .then(() => window.instgrm?.Embeds.process())
        .catch(() => {
          /* the plain links stay in place */
        });
    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="igrid">
      {posts.map((p) => (
        <div key={p.url} className="igrid__item" dangerouslySetInnerHTML={{ __html: embedHtml(p.url, p.label) }} />
      ))}
    </div>
  );
};

export default InstagramEmbeds;
