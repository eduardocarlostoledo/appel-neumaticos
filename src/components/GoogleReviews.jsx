import "../styles/GoogleReviews.css";
import { GOOGLE_PROFILE, GOOGLE_REVIEWS } from "../data/googleReviews.js";

// No Review/AggregateRating schema here: Google does not allow marking up
// reviews collected on its own platform as if they were the site's.
const Stars = ({ value }) => (
  <span className="gr-stars" aria-hidden="true">
    {"★★★★★".split("").map((star, i) => (
      <span key={i} className={i < Math.round(value) ? "is-on" : ""}>
        {star}
      </span>
    ))}
  </span>
);

const initialOf = (name) => name.trim().charAt(0).toUpperCase();

const GoogleReviews = () => {
  const { rating, reviewCount, mapsUrl, updatedAt } = GOOGLE_PROFILE;
  const ratingText = rating.toFixed(1).replace(".", ",");

  return (
    <section className="gr-section" aria-labelledby="gr-title">
      <div className="gr-inner">
        <header className="gr-head">
          <div>
            <span className="gr-eyebrow">Opiniones en Google</span>
            <h2 id="gr-title" className="gr-title">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <a
            className="gr-summary"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${ratingText} de 5 en Google, ${reviewCount} opiniones. Ver en Google Maps`}
          >
            <strong>{ratingText}</strong>
            <span>
              <Stars value={rating} />
              <small>{reviewCount} opiniones en Google</small>
            </span>
          </a>
        </header>

        <ul className="gr-grid">
          {GOOGLE_REVIEWS.map((review) => (
            <li key={review.author} className="gr-card">
              <blockquote>“{review.text}”</blockquote>
              <footer className="gr-author">
                <span className="gr-avatar" aria-hidden="true">
                  {initialOf(review.author)}
                </span>
                <span>
                  <strong>{review.author}</strong>
                  <small>{review.localGuide ? "Local Guide · Google" : "Reseña en Google"}</small>
                </span>
              </footer>
            </li>
          ))}
        </ul>

        <div className="gr-foot">
          <a className="gr-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Ver todas las opiniones en Google Maps
          </a>
          <small>Reseñas públicas de Google, actualizadas a {updatedAt}.</small>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
