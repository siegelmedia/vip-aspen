import { Link } from "react-router-dom";
import thumbWhiteFur from "@/assets/thumb-aspen-street-style-white-fur-coat.webp";
import thumbShearling from "@/assets/thumb-aspen-street-style-shearling-couple.webp";
import thumbGreyFur from "@/assets/thumb-aspen-street-style-grey-fox-fur-snow.webp";

const thumbs = [
  { src: thumbWhiteFur, alt: "Aspen street style photoshoot: white fur coat and black cowboy hat downtown" },
  { src: thumbShearling, alt: "Editorial street style photo of two men in shearling crossing an Aspen street" },
  { src: thumbGreyFur, alt: "Grey fox fur coat on a snowy Aspen street, photographed by Tatiana Berting" },
];

/**
 * A slim homepage band that points visitors to the photography service
 * (/aspen-photographer). Deliberately small: three thumbnails, one line of
 * copy and one button, between the service tiles and the black "Standards"
 * section.
 */
const PhotoBanner = () => (
  <section className="pband" aria-labelledby="pband-h">
    <div className="wrap pband__in">
      <Link to="/aspen-photographer" className="pband__thumbs" tabIndex={-1} aria-hidden="true">
        {thumbs.map((t) => (
          <img key={t.src} src={t.src} alt="" width={300} height={400} loading="lazy" decoding="async" />
        ))}
      </Link>
      <div className="pband__copy">
        <p className="pband__tag">New · Aspen Photoshoots</p>
        <h2 id="pband-h" className="pband__h">
          Your Aspen trip, <em>shot like a magazine cover</em>
        </h2>
        <p className="pband__sub">
          Private street style and editorial photo &amp; video with New York fashion photographer Tatiana Berting.
          Delivered in 48 hours, from $1,250.
        </p>
      </div>
      <Link to="/aspen-photographer" className="btn btn--dark pband__btn">
        <span>Book a Photoshoot</span>
      </Link>
    </div>
  </section>
);

export default PhotoBanner;
