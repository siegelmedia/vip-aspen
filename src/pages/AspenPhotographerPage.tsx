import { Link } from "react-router-dom";
import { Plane, Mountain, Wine, Sparkles, Camera, Film, Palette, ShieldCheck } from "lucide-react";
import PageWrapper from "@/components/layout/PageWrapper";
import PageHero from "@/components/layout/PageHero";
import SectionHeader from "@/components/layout/SectionHeader";
import Marquee from "@/components/site/Marquee";
import MotionVideos from "@/components/site/MotionVideos";
import PhotoInquiry from "@/components/site/PhotoInquiry";
import HowItWorks from "@/components/blocks/HowItWorks";
import { FaqSection, RelatedLinks } from "@/components/site/Shared";
import { COMPANY, WHATSAPP_NUMBER } from "@/data/constants";
import { TEL_HREF } from "@/data/site";
import { Accent } from "@/components/site/Shared";
import { absoluteUrl } from "@/lib/schema";
import heroImage from "@/assets/hero-aspen-photographer.webp";
import tatianaPhoto from "@/assets/photographer-tatiana-berting.webp";
import galleryWhiteFur from "@/assets/aspen-street-style-white-fur-coat.webp";
import galleryShearling from "@/assets/aspen-street-style-shearling-couple.webp";
import galleryCowboyHat from "@/assets/aspen-street-style-cowboy-hat-crosswalk.webp";
import galleryLeopard from "@/assets/aspen-street-style-leopard-coat.webp";
import galleryFriends from "@/assets/aspen-street-style-friends-downtown.webp";
import galleryMenswear from "@/assets/aspen-street-style-menswear.webp";
import galleryNight from "@/assets/aspen-editorial-night-flash.webp";
import galleryGreyFur from "@/assets/aspen-street-style-grey-fox-fur-snow.webp";
import occasionsPhoto from "@/assets/aspen-ski-photoshoot-fur-hat.webp";
import locationsPhoto from "@/assets/aspen-street-style-white-fur-red-coat.webp";
import type { FAQ, SEOData } from "@/types";

/**
 * Aspen photographer: private editorial and street style photo and video shoots
 * with Tatiana Berting. A custom page rather than a ServicePage data file
 * because it needs a photographer profile, a portfolio gallery and priced
 * packages (Andrew 2026-12-13 supplied the package prices to post here; the
 * site-wide "no posted rates" rule is about ride rates).
 *
 * Search intent targeted (see the page copy): "Aspen photographer", "Aspen
 * photoshoot", "private photoshoot Aspen", "Aspen vacation photographer",
 * "Aspen fashion / editorial photographer", "Aspen street style photography",
 * "paparazzi-style photoshoot", "ski and après-ski photos", "Aspen videographer".
 */

const SLUG = "aspen-photographer";
const PAGE_URL = `${COMPANY.url}/${SLUG}`;
const PHOTOGRAPHER = "Tatiana Berting";

const seo: SEOData = {
  title: "Aspen Photographer & Street Style Photoshoots",
  description:
    "Private Aspen photoshoots with New York editorial fashion photographer Tatiana Berting: street style, ski and après-ski, arrivals and events. From $1,250.",
  keywords:
    "Aspen photographer, Aspen photoshoot, private photoshoot Aspen, Aspen vacation photographer, luxury photographer Aspen, Aspen fashion photographer, editorial photographer Aspen, Aspen street style photography, street style photographer Aspen, paparazzi style photoshoot Aspen, Aspen ski photoshoot, apres ski photos Aspen, Aspen videographer, Aspen content creator photographer, Snowmass photographer, Aspen birthday photoshoot, Aspen proposal photographer, Aspen holiday photos",
  canonicalUrl: "/aspen-photographer",
  ogImage: "https://www.vipaspen.com/og-aspen-photographer.jpg",
};

interface Pkg {
  id: string;
  name: string;
  price: number;
  /** Short label under the name, e.g. the session length. */
  tag: string;
  summary: string;
  includes: string[];
  /** "Ideal for" line under the list. */
  idealFor?: string;
  featured?: boolean;
}

const packages: Pkg[] = [
  {
    id: "express",
    name: "Express Photoshoot",
    tag: "1-Hour Experience",
    price: 1250,
    summary: "An effortless way to capture your Aspen experience with beautiful, timeless imagery.",
    includes: [
      "1-hour professional photo session",
      "1 outfit / look",
      "1 location",
      "Creative direction and posing guidance",
      "Professionally edited photo gallery",
      "1 cinematic short-form video (vertical, social-ready)",
    ],
    idealFor: "Pre-dinner portraits, après-ski content or a quick lifestyle session.",
  },
  {
    id: "editorial",
    name: "Editorial Experience",
    tag: "2-Hour Extended Coverage",
    price: 3000,
    summary: "A luxury editorial photoshoot inspired by fashion campaigns and the iconic Aspen lifestyle.",
    includes: [
      "2-hour photoshoot with extended photo coverage",
      "2–3 outfit changes",
      "Up to 3 locations",
      "Creative direction and posing guidance",
      "Professionally edited photo gallery",
      "2 cinematic video reels with more movement and storytelling",
    ],
    idealFor: "Multiple locations, outfit changes or small private gatherings.",
    featured: true,
  },
  {
    id: "vip-full-day",
    name: "VIP Full-Day Coverage",
    tag: "Full Day + Black Car",
    price: 7500,
    summary:
      "A personalized luxury photography and videography experience with your dedicated visual storyteller throughout the day.",
    includes: [
      "Complimentary black car service",
      "Full-day private photo & video coverage",
      "Unlimited photo and video captures",
      "Unlimited looks and locations",
      "Airport arrivals, luxury lifestyle, après-ski, fine dining, exclusive events and private celebrations",
      "Candid moments and editorial-style portraits",
      "Professionally edited photo gallery",
      "Cinematic video content for social media",
      "Personalized coverage tailored to your itinerary",
    ],
  },
];

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const gallery = [
  { src: galleryWhiteFur, alt: "Aspen street style photo: white fur coat, black cowboy hat and leather trousers on a snowy downtown Aspen sidewalk" },
  { src: galleryShearling, alt: "Two men in shearling and white fur crossing a downtown Aspen street, editorial street style photography" },
  { src: galleryCowboyHat, alt: "Woman in a patchwork shearling coat, cowboy hat and western boots crossing a street in Aspen, Colorado" },
  { src: galleryLeopard, alt: "Leopard-print maxi coat and cowboy hat, street style photoshoot in downtown Aspen at Christmas" },
  { src: galleryFriends, alt: "Two friends in black fur coats and moon boots walking past Aspen boutiques, candid street style photo" },
  { src: galleryMenswear, alt: "Menswear street style in Aspen: grey blazer, camel knit and trousers on a downtown crosswalk" },
  { src: galleryNight, alt: "Night editorial photo in Aspen with flash: black cowboy hat, curly hair and black fur jacket" },
  { src: galleryGreyFur, alt: "Woman in an oversized grey fox fur coat on a snowy Aspen street, editorial street style photo" },
];

const occasions = [
  { icon: Plane, title: "Arrivals", description: "Off the jet or out of the car and straight into your first frame." },
  { icon: Camera, title: "Street Style", description: "Candid, paparazzi-style fashion on Aspen's downtown streets." },
  { icon: Mountain, title: "Ski Days", description: "Gondola mornings and on-mountain style, with the Elk Mountains behind you." },
  { icon: Wine, title: "Après-Ski & Dining", description: "The golden-hour drink, the table, the toast, shot discreetly." },
  { icon: Sparkles, title: "Celebrations", description: "Birthdays, proposals, anniversaries and private events." },
  { icon: Film, title: "Video for Social", description: "Cinematic vertical reels, ready for Instagram and TikTok." },
];

const steps = [
  { step: 1, title: "Inquire", description: "Share your dates, package and who is in the shoot." },
  { step: 2, title: "Plan", description: "Looks, locations and timing built around your itinerary." },
  { step: 3, title: "Shoot", description: "Guided posing and direction, so every frame feels natural." },
  { step: 4, title: "Receive", description: "Your edited gallery and video within 48 hours." },
];

/** Included with every package (Tatiana's list, 2026-12-13). */
const allPackages = [
  { icon: Camera, title: "Guided posing & direction" },
  { icon: Palette, title: "High-end editing & color grading" },
  { icon: Film, title: "Instagram & TikTok-ready content" },
  { icon: ShieldCheck, title: "Discreet, private service" },
];

/** Booking terms, shown as one slim line under the packages. */
const terms = [
  "Delivered within 48 hours",
  "Express delivery on request",
  "50% deposit secures your date",
  "Balance due on shoot day",
];

/** The strip under the header (the site-wide marquee, with this page's words). */
const marquee = [
  "Editorial Street Style",
  "Photo & Cinematic Video",
  "Delivered in 48 Hours",
  "Arrivals · Ski Days · Après-Ski",
  "New York Fashion Photographer",
  "Aspen · Snowmass",
];

/**
 * Header video over the middle panel of the triptych (Tatiana's Aspen street style reel,
 * muted). left/width match the panel in the scratchpad hero script: 1920 wide, 6 px gaps.
 */
const HERO_VIDEO = { src: "/video/aspen-street-style-reel.mp4", left: (642 / 1920) * 100, width: (636 / 1920) * 100 };

/** Tatiana's Aspen street style clips (original files, silent), side by side under her bio. */
const CLIPS = [
  {
    src: "/video/aspen-street-style-reel.mp4",
    poster: "/video/aspen-street-style-reel-1-poster.webp",
    label: "Aspen street style video by Tatiana Berting: fur coats and winter fashion on snowy downtown streets",
  },
  {
    src: "/video/aspen-street-style-reel-2.mp4",
    poster: "/video/aspen-street-style-reel-2-poster.webp",
    label: "Aspen street style video by Tatiana Berting: shearling, wool coats and holiday lights downtown",
  },
];

const PORTFOLIO = [
  { label: "Instagram", handle: "@berting_photography", url: "https://www.instagram.com/berting_photography/" },
  { label: "TikTok", handle: "@bertingmedia", url: "https://www.tiktok.com/@bertingmedia" },
];

const locations = [
  "Downtown Aspen streets and the pedestrian malls",
  "Historic Main Street and the Hotel Jerome",
  "The Aspen Mountain gondola plaza",
  "Aspen Highlands, Buttermilk and Snowmass",
  "Your hotel, chalet or private residence",
  "Private jet arrivals and the black car itself",
  "Restaurants, après-ski terraces and private events",
];

const faqs: FAQ[] = [
  {
    question: "How much does a private photoshoot in Aspen cost?",
    answer:
      "VIP Aspen photoshoots with Tatiana Berting have three packages: the Express Photoshoot is $1,250 (a one-hour session with one look, one location, an edited gallery and one vertical cinematic video), the Editorial Experience is $3,000 (a two-hour shoot, two to three outfit changes, up to three locations and two video reels), and VIP Full-Day Coverage is $7,500 (full-day photo and video coverage with unlimited looks and locations, plus complimentary black car service). A 50% deposit secures your date and the balance is due on the shoot day.",
  },
  {
    question: "Who is the photographer?",
    answer:
      "Tatiana Berting is an editorial fashion photographer based in New York who specializes in high-end lifestyle photography and cinematic short-form video for private clients, creators and VIP guests. She brings the eye of Fashion Week and the red carpet to Aspen. Her portfolio is on Instagram at @berting_photography and on TikTok at @bertingmedia.",
  },
  {
    question: "How quickly will I receive my photos and video?",
    answer:
      "Standard delivery is within 48 hours of your shoot, edited and color graded and optimized for Instagram and TikTok. Express delivery is available on request if you want to post sooner.",
  },
  {
    question: "How do I book, and is a deposit required?",
    answer:
      "Call, text or email VIP Aspen with your dates and the package you want. A 50% deposit secures your date and time, and the balance is due on the day of the shoot.",
  },
  {
    question: "What is a street style photoshoot?",
    answer:
      "A street style photoshoot is fashion photography made to look candid: you walk, cross the street, step out of a car or stop at a shop window in your own outfits while the photographer captures you the way Fashion Week street style is photographed. In Aspen it is shot on the downtown streets and pedestrian malls, with the historic brick storefronts and the mountains as the backdrop.",
  },
  {
    question: "Can you do a paparazzi-style photoshoot in Aspen?",
    answer:
      "Yes. Candid, paparazzi-style coverage is the heart of the street style shoots: you go about your day while Tatiana photographs you discreetly from a distance and up close. It suits arrivals, shopping on the downtown streets and evenings out. Tell us when you inquire and we will plan the route and timing for it.",
  },
  {
    question: "Where are the best places for a photoshoot in Aspen?",
    answer:
      "Favorite Aspen photo locations include the downtown streets and pedestrian malls, historic Main Street by the Hotel Jerome, the Aspen Mountain gondola plaza, Aspen Highlands, Buttermilk and Snowmass, your hotel or residence, and private jet arrivals.",
  },
  {
    question: "Is video included?",
    answer:
      "Yes. Every package includes cinematic short-form video, shot vertically and ready for Instagram and TikTok. The Express Photoshoot includes one video, the Editorial Experience includes two with more movement and storytelling, and VIP Full-Day Coverage includes cinematic video content throughout the day.",
  },
  {
    question: "Is transportation included with a photoshoot?",
    answer:
      "VIP Full-Day Coverage includes complimentary black car service, so you are driven between locations all day. For the Express and Editorial packages you can add a chauffeured Rolls-Royce Cullinan or Cadillac Escalade, which is also a striking prop for arrival shots; the car is quoted separately.",
  },
  {
    question: "Do I need to know how to pose?",
    answer:
      "No. Every package includes creative direction and posing guidance. Tatiana directs the shoot the way she directs editorial and campaign work, so you only need to bring your outfits and enjoy Aspen.",
  },
  {
    question: "Can couples, families or friends be photographed together?",
    answer:
      "Yes. Tell us who will be in the shoot when you inquire, along with how many looks you are planning, and we will confirm the right package and timing.",
  },
  {
    question: "How far ahead should I book an Aspen photoshoot?",
    answer:
      "Book as early as you can for the Christmas to New Year's weeks, Presidents' Day, X Games and the Food & Wine Classic, when Aspen is busiest. Two to four weeks ahead is ideal the rest of the year, and short-notice requests are accepted when the calendar allows.",
  },
];

/** Service with priced offers, the photographer as a Person, and the portfolio as an ImageGallery. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Aspen Photographer: Editorial & Street Style Photoshoots",
      serviceType: "Photography and videography",
      description: seo.description,
      url: PAGE_URL,
      image: absoluteUrl(heroImage),
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: ["Aspen", "Snowmass Village"].map((name) => ({
        "@type": "City",
        name,
        containedInPlace: { "@type": "State", name: "Colorado" },
      })),
      audience: { "@type": "Audience", audienceType: "Visitors and residents of Aspen, Colorado" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Aspen photoshoot packages",
        itemListElement: packages.map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: `${p.summary} Includes: ${p.includes.join("; ")}.`,
          price: p.price,
          priceCurrency: "USD",
          url: `${PAGE_URL}#${p.id}`,
          availability: "https://schema.org/InStock",
          seller: { "@id": `${COMPANY.url}/#organization` },
        })),
      },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: Math.min(...packages.map((p) => p.price)),
        highPrice: Math.max(...packages.map((p) => p.price)),
        priceCurrency: "USD",
        offerCount: packages.length,
      },
    },
    {
      "@type": "Person",
      "@id": `${PAGE_URL}#tatiana-berting`,
      name: PHOTOGRAPHER,
      jobTitle: "Editorial Fashion Photographer",
      description:
        "New York editorial fashion photographer specializing in high-end lifestyle photography and cinematic short-form video for private clients, creators and VIP guests, bringing the eye of Fashion Week and the red carpet to Aspen.",
      image: absoluteUrl(tatianaPhoto),
      url: `${PAGE_URL}#tatiana-berting`,
      sameAs: PORTFOLIO.map((p) => p.url),
      homeLocation: { "@type": "City", name: "New York" },
      knowsAbout: [
        "Editorial fashion photography",
        "Lifestyle photography",
        "Street style photography",
        "Red carpet photography",
        "Cinematic short-form video",
        "Social media content",
      ],
      affiliation: { "@id": `${COMPANY.url}/#organization` },
    },
    {
      "@type": "ImageGallery",
      "@id": `${PAGE_URL}#gallery`,
      name: "Aspen street style photography",
      url: `${PAGE_URL}#gallery`,
      image: [
        ...gallery,
        { src: occasionsPhoto, alt: "Aspen ski photoshoot: sequin gown, fur trapper hat and bamboo poles by the chairlift" },
        { src: locationsPhoto, alt: "White shearling coat and red wool coat on a downtown Aspen sidewalk, street style photo" },
      ].map((g) => ({
        "@type": "ImageObject",
        contentUrl: absoluteUrl(g.src),
        caption: g.alt,
        contentLocation: { "@type": "Place", name: "Aspen, Colorado" },
        creator: { "@id": `${PAGE_URL}#tatiana-berting` },
      })),
    },
  ],
};

const related = [
  { label: "Rolls-Royce Cullinan", href: "/rolls-royce-cullinan" },
  { label: "Hourly Chauffeur", href: "/hourly-chauffeur" },
  { label: "Private Jet Transfers", href: "/aspen-private-jet-transfer" },
  { label: "New Year's Eve & Holidays", href: "/aspen-new-years-eve-transportation" },
  { label: "Event Transportation", href: "/special-event-transportation" },
  { label: "Wedding Transportation", href: "/aspen-wedding-transportation" },
];

const AspenPhotographerPage = () => (
  <PageWrapper
    seo={seo}
    schemaData={schema}
    faqs={faqs}
    breadcrumbs={[
      { name: "Home", url: COMPANY.url },
      { name: "Aspen Photographer", url: PAGE_URL },
    ]}
  >
    <PageHero
      data={{
        tagline: "Aspen Photographer",
        headline: "Aspen Street Style & {{Editorial Photoshoots}}",
        description:
          "Private photo and video shoots with New York editorial fashion photographer Tatiana Berting, shot discreetly in Aspen.",
        bgImage: heroImage,
        ctaLabel: "View Packages",
        ctaLink: "#packages",
      }}
      crumbs={[{ name: "Home", href: "/" }, { name: "Aspen Photographer" }]}
      imagePosition="50% 0%"
      video={HERO_VIDEO}
    />
    <Marquee items={marquee} label="Aspen photoshoots at a glance" />

    {/* Intro: the homepage pattern, a display line beside one short paragraph and three facts */}
    <section className="sec sec--intro sec--intro-tight">
      <div className="wrap intro">
        <div className="intro__disp">
          <p className="disp">Shot Like a Magazine Cover</p>
        </div>
        <div className="intro__text">
          <h2 className="intro__h">Private Photoshoots in Aspen, Colorado</h2>
          <p>
            Street style, ski days, après-ski, arrivals and celebrations, photographed by New York editorial fashion
            photographer Tatiana Berting. Every package includes guided posing, an edited gallery and cinematic video,
            and the Full-Day package adds a <Link to="/black-car-service">black car and chauffeur</Link>.
          </p>
          <dl className="intro__facts">
            <div>
              <dt className="vh">Packages from</dt>
              <dd>
                <b>{usd(packages[0].price)}</b>
                <span>Packages from</span>
              </dd>
            </div>
            <div>
              <dt className="vh">Delivery</dt>
              <dd>
                <b>48 hrs</b>
                <span>Gallery delivery</span>
              </dd>
            </div>
            <div>
              <dt className="vh">Included</dt>
              <dd>
                <b>Photo + Video</b>
                <span>In every package</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    {/* Gallery */}
    <section id="gallery" className="sec sec--paper">
      <div className="wrap">
        <SectionHeader
          eyebrow="Portfolio"
          heading="Aspen {{Street Style}}"
          subtitle="Fur, shearling, cowboy hats and brick storefronts, photographed the way Fashion Week is."
        />
        <div className="pgal">
          {gallery.map((g) => (
            <figure key={g.src}>
              <img src={g.src} alt={g.alt} width={900} height={1200} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>

    {/* Photographer */}
    <section id="photographer" className="sec">
      <div className="wrap duo">
        <figure className="duo__img photog__img">
          <img
            src={tatianaPhoto}
            alt="Tatiana Berting, New York editorial fashion photographer, holding her camera"
            width={900}
            height={1125}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="duo__copy">
          <p className="eyebrow">The Photographer</p>
          <h2 className="h2">
            Tatiana <em>Berting</em>
          </h2>
          <ul className="crew__creds photog__creds">
            <li>Editorial fashion</li>
            <li>Lifestyle</li>
            <li>Fashion Week</li>
            <li>Red carpet</li>
            <li>Short-form video</li>
          </ul>
          <p>
            New York editorial fashion photographer Tatiana Berting brings the eye of Fashion Week and the red carpet to
            Aspen: discreet, magazine-worthy photo and video of arrivals, ski days, après-ski, private dinners and
            celebrations.
          </p>
          <p>
            She specializes in high-end lifestyle photography and cinematic short-form video for private clients,
            creators and VIP guests, with an elegant, effortless, editorial feel.
          </p>
          <div className="photog__links">
            {PORTFOLIO.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
                <span>{p.label}</span>
                {p.handle}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* In motion: Tatiana's own street style clips */}
    <section id="in-motion" className="sec sec--ink">
      <div className="wrap">
        <SectionHeader eyebrow="Cinematic Video" heading="Aspen Street Style {{in Motion}}" />
        <MotionVideos clips={CLIPS} />
      </div>
    </section>

    {/* Packages */}
    <section id="packages" className="sec sec--paper">
      <div className="wrap">
        <SectionHeader
          eyebrow="Packages"
          heading="Aspen Photoshoot {{Packages}}"
          subtitle="From a single look to a full day of photo and video coverage."
        />
        <div className="pkgs">
          {packages.map((p) => (
            <article key={p.id} id={p.id} className={`pkg${p.featured ? " is-featured" : ""}`}>
              {p.featured && <p className="pkg__flag">Most Popular</p>}
              <h3 className="pkg__name">
                {p.name}
                <small>{p.tag}</small>
              </h3>
              <p className="pkg__price">{usd(p.price)}</p>
              <p className="pkg__sum">{p.summary}</p>
              <ul className="svc__list pkg__list">
                {p.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {p.idealFor && (
                <p className="pkg__ideal">
                  <b>Ideal for</b> {p.idealFor}
                </p>
              )}
              <a className={`btn ${p.featured ? "btn--brass" : "btn--dark"}`} href="#booking">
                <span>Book {p.name.split(" ")[0] === "VIP" ? "Full Day" : p.name.split(" ")[0]}</span>
              </a>
            </article>
          ))}
        </div>

        <ul className="incl" aria-label="Included with every package">
          {allPackages.map((a) => {
            const Icon = a.icon;
            return (
              <li key={a.title}>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                <span>{a.title}</span>
              </li>
            );
          })}
        </ul>
        <ul className="terms" aria-label="Delivery and booking terms">
          {terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>

    {/* What we photograph */}
    <section className="sec">
      <div className="wrap">
        <SectionHeader eyebrow="What We Photograph" heading="Every Part of {{Your Aspen Story}}" />
        <div className="occ">
          <figure className="occ__img">
            <img
              src={occasionsPhoto}
              alt="Aspen ski photoshoot: woman in a sequin gown and fur trapper hat on skis by the chairlift"
              width={900}
              height={1200}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="svc svc--2">
            {occasions.map((o) => {
              const Icon = o.icon;
              return (
                <div key={o.title} className="svc__card">
                  <span className="svc__icon">
                    <Icon aria-hidden="true" strokeWidth={1.5} />
                  </span>
                  <h3>{o.title}</h3>
                  <p>{o.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="sec sec--paper">
      <div className="wrap">
        <HowItWorks steps={steps} heading="How a Shoot {{Works}}" />
      </div>
    </section>

    {/* Locations */}
    <section className="sec sec--ink">
      <div className="wrap duo duo--dark">
        <figure className="duo__img photog__img">
          <img
            src={locationsPhoto}
            alt="White shearling coat and a red wool coat on a brick sidewalk in downtown Aspen, street style photo"
            width={900}
            height={1200}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="duo__copy">
          <p className="eyebrow">Locations</p>
          <h2 className="h2">
            The Best Photo Spots <em>in Aspen</em>
          </h2>
          <p>Victorian brick and holiday lights downtown, the Elk Mountains minutes away.</p>
          <ul className="ticks photog__spots">
            {locations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <FaqSection faqs={faqs} heading="Aspen Photoshoot {{Questions}}" />

    <RelatedLinks items={related} heading="Pair Your Shoot With" paper />

    {/* Booking: the inquiry form with Tatiana's live blackout dates, beside the direct lines */}
    <section className="bookband" id="booking">
      <div className="wrap bookband__grid">
        <div className="bookband__copy">
          <p className="eyebrow">Reserve</p>
          <h2 className="h2">
            <Accent text="Book Your {{Aspen Photoshoot}}" />
          </h2>
          <p className="lead">
            Pick a day and a package and we will confirm with you directly. Greyed-out days on the calendar are already
            booked. A 50% deposit secures your date; the balance is due on the day of the shoot.
          </p>
          <div className="reach reach--stack">
            <a href={TEL_HREF}>
              <b>Call or text</b>
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I'm interested in an Aspen photoshoot with Tatiana Berting.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <b>WhatsApp</b>
              <span>Message us</span>
            </a>
            <a href={`mailto:${COMPANY.email}`}>
              <b>Email</b>
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>
        <div className="inq">
          <PhotoInquiry
            packages={[
              ...packages.map((p) => ({ id: p.id, name: p.name, detail: `${p.tag} · ${usd(p.price)}` })),
              { id: "unsure", name: "Not sure yet", detail: "Help me choose" },
            ]}
          />
        </div>
      </div>
    </section>
  </PageWrapper>
);

export default AspenPhotographerPage;
