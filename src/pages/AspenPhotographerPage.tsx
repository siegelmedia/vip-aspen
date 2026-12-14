import { Link } from "react-router-dom";
import { Plane, Mountain, Wine, Sparkles, Camera, Film } from "lucide-react";
import PageWrapper from "@/components/layout/PageWrapper";
import PageHero from "@/components/layout/PageHero";
import SectionHeader from "@/components/layout/SectionHeader";
import HowItWorks from "@/components/blocks/HowItWorks";
import BookingCTA from "@/components/blocks/BookingCTA";
import { FaqSection, RelatedLinks } from "@/components/site/Shared";
import InstagramEmbeds from "@/components/site/InstagramEmbeds";
import { COMPANY } from "@/data/constants";
import { TEL_HREF } from "@/data/site";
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
import occasionsPhoto from "@/assets/aspen-street-style-grey-fox-fur-snow.webp";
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
];

const occasions = [
  {
    icon: Plane,
    title: "Arrivals",
    description:
      "Step off the jet or out of the car and into your first frame. Arrival coverage at the airport, your hotel or your residence sets the tone for the whole trip.",
  },
  {
    icon: Camera,
    title: "Street Style",
    description:
      "Candid, paparazzi-style fashion photography on Aspen's downtown streets and pedestrian malls, styled the way you would see it from Fashion Week.",
  },
  {
    icon: Mountain,
    title: "Ski Days",
    description:
      "On-mountain style, gondola mornings and the walk to the lift, photographed with the Elk Mountains behind you rather than a phone at arm's length.",
  },
  {
    icon: Wine,
    title: "Après-Ski & Fine Dining",
    description:
      "The golden hour drink, the table, the toast. Discreet coverage that captures the evening without interrupting it.",
  },
  {
    icon: Sparkles,
    title: "Celebrations & Events",
    description:
      "Birthdays, proposals, anniversaries, holiday parties and private events, from the getting-ready shots to the last dance.",
  },
  {
    icon: Film,
    title: "Video for Social",
    description:
      "Every package includes cinematic video, edited as reels you can post, so your Aspen trip lives on your feed the way it felt in person.",
  },
];

const steps = [
  {
    step: 1,
    title: "Inquire",
    description: "Call, text or email with your dates, the package you have in mind and who will be in the shoot.",
  },
  {
    step: 2,
    title: "Plan the Story",
    description:
      "Tatiana plans looks, locations and timing around your itinerary, light and the Aspen weather, so the day runs smoothly.",
  },
  {
    step: 3,
    title: "The Shoot",
    description:
      "Creative direction and posing guidance throughout, so you never wonder what to do with your hands. Full-day clients ride in a black car between locations.",
  },
  {
    step: 4,
    title: "Your Gallery in 48 Hours",
    description:
      "Your edited, color-graded photo gallery and cinematic video arrive within 48 hours, ready for Instagram and TikTok. Express delivery is available on request.",
  },
];

/** Included with every package (Tatiana's list, 2026-12-13). */
const allPackages = [
  { title: "Guided Shooting Experience", text: "Posing and direction from start to finish, so you look natural in every frame." },
  { title: "High-End Editing", text: "Every image is professionally edited and color graded for an editorial finish." },
  { title: "Social-Ready Content", text: "Photos and vertical video optimized for Instagram and TikTok, ready to post." },
  { title: "Discreet Service", text: "Professional and private, for luxury clientele who value their privacy." },
];

const delivery = [
  { label: "Standard delivery", value: "Within 48 hours" },
  { label: "Express delivery", value: "Available on request" },
  { label: "To book", value: "50% deposit secures your date and time" },
  { label: "Balance", value: "Due on the day of the shoot" },
];

const PORTFOLIO = [
  { label: "Instagram", handle: "@berting_photography", url: "https://www.instagram.com/berting_photography/" },
  { label: "TikTok", handle: "@bertingmedia", url: "https://www.tiktok.com/@bertingmedia" },
];

/** Instagram reels shown on the page (Andrew 2026-12-13). Add a post: one line here. */
const REELS = [
  { url: "https://www.instagram.com/p/DS24_qyiTtA/", label: "What to wear in Aspen? Watch on Instagram" },
  { url: "https://www.instagram.com/p/DTMdeyOjNS1/", label: "Aspen Holidays 2025/2026. Watch on Instagram" },
];

const locations = [
  "Downtown Aspen streets and the pedestrian malls",
  "Historic Main Street and the Hotel Jerome",
  "The Aspen Mountain gondola plaza",
  "Aspen Highlands, Buttermilk and Snowmass",
  "Your hotel, chalet or private residence",
  "Private jet arrivals and the black car itself",
  "Restaurants, après-ski terraces and private events",
  "Maroon Bells and the Roaring Fork Valley (seasonal access)",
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
      "Favorite Aspen photo locations include the downtown streets and pedestrian malls, historic Main Street by the Hotel Jerome, the Aspen Mountain gondola plaza, Aspen Highlands, Buttermilk and Snowmass, your hotel or residence, and private jet arrivals. Maroon Bells and the high valleys are spectacular but access is seasonal, so we plan those around road and weather conditions.",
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
        { src: occasionsPhoto, alt: "Grey fox fur coat on a snowy Aspen street, editorial street style photo" },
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
          "Private photo and video shoots with New York editorial fashion photographer Tatiana Berting. Magazine-worthy imagery of your arrival, ski days, après-ski and celebrations, shot discreetly in Aspen.",
        bgImage: heroImage,
        ctaLabel: "View Packages",
        ctaLink: "#packages",
      }}
      crumbs={[{ name: "Home", href: "/" }, { name: "Aspen Photographer" }]}
      imagePosition="50% 0%"
    />

    {/* Intro + at a glance: answer-first copy for search and AI answer engines */}
    <section className="sec overview">
      <div className="wrap overview__grid">
        <div className="overview__intro">
          <p className="eyebrow">Private Photoshoots in Aspen</p>
          <h2 className="h2">
            Your Aspen Trip, <em>Shot Like a Magazine Cover</em>
          </h2>
          <div className="prose" style={{ marginTop: "1.25rem" }}>
            <p className="lead" style={{ maxWidth: "62ch" }}>
              VIP Aspen offers private photoshoots in Aspen, Colorado with Tatiana Berting, a New York editorial fashion
              photographer. Sessions cover street style on the downtown streets, ski days, après-ski, private dinners,
              arrivals and celebrations, with a professionally edited gallery and cinematic video in every package.
              Packages start at {usd(packages[0].price)}.
            </p>
            <p style={{ color: "var(--muted)", marginTop: "1rem", maxWidth: "62ch" }}>
              Aspen is one of the most photographed towns in the world, and its streets in winter look like a fashion
              week of their own: fur and shearling, cowboy hats, moon boots and brick storefronts under the mountain.
              Phone photos rarely do it justice. A dedicated photographer does, and so does doing it discreetly. Our
              clients are used to privacy, so every shoot is planned around your comfort and your schedule, and the
              Full-Day package pairs your photographer with a <Link to="/black-car-service">black car and chauffeur</Link>{" "}
              so the day moves as smoothly as the rest of your stay.
            </p>
          </div>
        </div>
        <aside className="glance" aria-labelledby="photo-glance-h">
          <h2 id="photo-glance-h">At a Glance</h2>
          <dl>
            <div>
              <dt>Photographer</dt>
              <dd>Tatiana Berting, New York editorial fashion photographer</dd>
            </div>
            <div>
              <dt>Packages</dt>
              <dd>
                {packages.map((p) => (
                  <span key={p.id} style={{ display: "block" }}>
                    {p.name}: {usd(p.price)}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Every package includes</dt>
              <dd>Posing and direction, high-end editing and color grading, and social-ready cinematic video</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Within 48 hours; express on request</dd>
            </div>
            <div>
              <dt>Booking</dt>
              <dd>50% deposit secures your date; balance due on shoot day</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>Aspen, Snowmass and the Roaring Fork Valley</dd>
            </div>
            <div>
              <dt>Book</dt>
              <dd>
                <a href={TEL_HREF}>{COMPANY.phoneDisplay}</a> or <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </dd>
            </div>
          </dl>
          <a className="btn btn--brass" href="#booking">
            <span>Book a Shoot</span>
          </a>
        </aside>
      </div>
    </section>

    {/* Photographer */}
    <section id="photographer" className="sec sec--paper">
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
            Tatiana Berting, <em>Editorial Fashion Photographer</em>
          </h2>
          <ul className="crew__creds photog__creds">
            <li>New York</li>
            <li>Editorial fashion</li>
            <li>Lifestyle</li>
            <li>Fashion Week</li>
            <li>Red carpet</li>
            <li>Short-form video</li>
          </ul>
          <p>
            New York editorial fashion photographer Tatiana Berting brings the eye of Fashion Week and the red carpet to
            Aspen. For VIP Aspen clients, she creates discreet, magazine-worthy photo and video coverage of arrivals, ski
            days, après-ski, private dinners, and celebrations: effortless, elegant, and unmistakably iconic.
          </p>
          <p>
            Tatiana specializes in high-end lifestyle photography and cinematic short-form video for private clients,
            creators, and VIP guests. Her work focuses on elegant, effortless imagery with a natural, editorial feel,
            made for Aspen moments, events, and luxury travel memories. She directs when you want direction, steps back
            when the moment is better candid, and delivers content that is ready for Instagram and TikTok.
          </p>
          <p className="photog__social">
            See more of her work:{" "}
            {PORTFOLIO.map((p, i) => (
              <span key={p.url}>
                {i > 0 && " · "}
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.label} {p.handle}
                </a>
              </span>
            ))}
          </p>
          <a className="btn btn--dark" href="#packages">
            <span>See the Packages</span>
          </a>
        </div>
      </div>
    </section>

    {/* Gallery */}
    <section id="gallery" className="sec">
      <div className="wrap">
        <SectionHeader
          eyebrow="Portfolio"
          heading="Aspen {{Street Style}}"
          subtitle="Downtown Aspen in winter: fur, shearling, cowboy hats and brick storefronts, photographed the way Fashion Week is."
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

    {/* Reels: Tatiana's own Aspen videos, as official Instagram embeds */}
    <section id="reels" className="sec sec--ink">
      <div className="wrap">
        <div className="sec__head center">
          <p className="eyebrow">Cinematic Video</p>
          <h2 className="h2">
            Aspen Street Style <em>in Motion</em>
          </h2>
          <p className="lead">
            Every package includes cinematic short-form video. Here is Tatiana's recent Aspen work, as it appears on her
            Instagram.
          </p>
        </div>
        <InstagramEmbeds posts={REELS} />
        <p className="igrid__more">
          More on{" "}
          {PORTFOLIO.map((p, i) => (
            <span key={p.url}>
              {i > 0 && " and "}
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.label} {p.handle}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>

    {/* Packages */}
    <section id="packages" className="sec sec--paper">
      <div className="wrap">
        <SectionHeader
          eyebrow="Packages"
          heading="Aspen Photoshoot {{Packages}}"
          subtitle="Three ways to work with Tatiana, from a single look to a full day of photo and video coverage."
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

        <div className="pkg-all">
          <div>
            <p className="eyebrow">Included With Every Package</p>
            <ul className="pkg-all__list">
              {allPackages.map((a) => (
                <li key={a.title}>
                  <b>{a.title}</b>
                  <span>{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="glance" aria-labelledby="photo-terms-h">
            <h2 id="photo-terms-h">Delivery & Booking</h2>
            <dl>
              {delivery.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>

    {/* What we photograph */}
    <section className="sec">
      <div className="wrap">
        <SectionHeader
          eyebrow="What We Photograph"
          heading="Every Part of {{Your Aspen Story}}"
          subtitle="From the moment you land to the last toast of the night."
        />
        <div className="occ">
          <figure className="occ__img">
            <img
              src={occasionsPhoto}
              alt="Woman in an oversized grey fox fur coat on a snowy Aspen street, editorial street style photo"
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
          <p>
            Aspen gives a photographer two looks in one town: the Victorian brick and holiday lights of downtown, and the
            Elk Mountains a few minutes away. Tatiana chooses locations by the light and the story you want, and with
            the Full-Day package your chauffeur moves you between them so no time is lost to parking or the cold.
          </p>
          <h3 className="photog__subh">Favorite Locations</h3>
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

    <BookingCTA
      id="booking"
      variant="contact-only"
      serviceType="an Aspen photoshoot with Tatiana Berting"
      heading="Book Your {{Aspen Photoshoot}}"
      subheading="Tell us your dates, the package you are considering and who will be in the shoot. We will confirm availability and plan the details with Tatiana. A 50% deposit secures your date; the balance is due on shoot day."
    />
  </PageWrapper>
);

export default AspenPhotographerPage;
