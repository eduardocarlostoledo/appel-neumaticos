import "../styles/Hero.css";
import storefront from "../images/frente.webp";
import { appelInquiryMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";

const TRUST = [
  { value: "+20.000", label: "neumáticos vendidos" },
  { value: "15 años", label: "de experiencia" },
  { value: "300 m", label: "de la aduana con Posadas" },
];

const BRANDS = ["Michelin", "Pirelli", "Bridgestone", "Dunlop", "Firestone"];

// No entrance animation on purpose: the H1 is the LCP element and ships prerendered.
const Hero = () => (
  <section className="home-hero" id="inicio" aria-labelledby="home-hero-title">
    <div className="home-hero-inner">
      <div className="home-hero-copy">
        <span className="home-hero-eyebrow">Showroom en Encarnación, Paraguay</span>

        <h1 id="home-hero-title" className="home-hero-title">
          Cubiertas y neumáticos en Encarnación{" "}
          <span className="home-hero-accent">al mejor precio</span>
        </h1>

        <p className="home-hero-lead">
          Para auto, moto y camioneta. Mandanos la medida por WhatsApp y te
          confirmamos precio y stock antes de que vengas al local.
        </p>

        <div className="home-hero-ctas">
          <a
            href={buildWhatsAppUrl(appelInquiryMessage("consulta de stock y precios"))}
            className="home-hero-btn home-hero-btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar precio por WhatsApp
          </a>
          <a href="#productos" className="home-hero-btn home-hero-btn--ghost">
            Ver catálogo
          </a>
        </div>

        <ul className="home-hero-trust" aria-label="Por qué elegirnos">
          {TRUST.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="home-hero-media">
        <img
          src={storefront}
          alt="Frente del local de Appel Neumáticos Showroom en la rotonda de la Ruta Internacional, Encarnación"
          width="678"
          height="510"
          fetchPriority="high"
        />
        <figcaption className="home-hero-caption">
          <strong>Rotonda Ruta Internacional</strong>
          <span>Encarnación · frente a Posadas, Misiones</span>
        </figcaption>
      </figure>
    </div>

    <div className="home-hero-brands" aria-label="Marcas que trabajamos">
      <span>Trabajamos con</span>
      <ul>
        {BRANDS.map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
        <li>y más</li>
      </ul>
    </div>
  </section>
);

export default Hero;
