import { Link } from "react-router-dom";
import { appelInquiryMessage, buildWhatsAppUrl } from "../../utils/whatsapp.js";

export const BrandBanner = () => (
  <header
    className="seo-panel seo-panel-inner"
  >
    <div className="seo-header">
      <span className="seo-kicker">Showroom en Encarnación</span>
      <h2 className="seo-title">
        Appel Neumáticos Showroom
      </h2>
      <p className="seo-copy">
        Neumáticos para auto, moto y camioneta. Especialistas en motos de alto
        rendimiento, alta cilindrada y enduro. Consultas por WhatsApp desde Paraguay
        y Argentina.
      </p>
    </div>

    <div className="seo-pill-row">
      <span className="seo-pill">Rotonda Ruta Internacional</span>
      <span className="seo-pill">300 m de la aduana</span>
      <span className="seo-pill">+20.000 vendidos</span>
      <span className="seo-pill">15 años de experiencia</span>
    </div>

    <div className="seo-meta-row" style={{ marginTop: "1rem" }}>
      <Link to="/autos/cubiertas" className="seo-link seo-link-secondary">
        Ver cubiertas para autos
      </Link>
      <Link to="/motos/cubiertas" className="seo-link seo-link-secondary">
        Ver cubiertas para motos
      </Link>
      <a
        href={buildWhatsAppUrl(appelInquiryMessage("cubiertas y más información"))}
        className="seo-link seo-link-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Consultar por WhatsApp
      </a>
    </div>

  </header>
);
