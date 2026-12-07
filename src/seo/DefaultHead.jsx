import { Helmet } from "react-helmet";
import { SITE_URL } from "./routes.js";

// Defaults for every route; pages override title/description via their own <Helmet>.
const DefaultHead = () => (
  <Helmet
    htmlAttributes={{ lang: "es" }}
    defaultTitle="Neumáticos en Encarnación, Paraguay | Appel Neumáticos Showroom"
  >
    <meta
      name="description"
      content="Appel Neumáticos Showroom en Encarnación, Paraguay. Cubiertas para auto, moto y camioneta con consulta directa por WhatsApp para clientes de Paraguay y Argentina."
    />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Appel Neumáticos Showroom" />
    <meta property="og:locale" content="es_PY" />
    <meta property="og:image" content={`${SITE_URL}/logo.png`} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={`${SITE_URL}/logo.png`} />
  </Helmet>
);

export default DefaultHead;
