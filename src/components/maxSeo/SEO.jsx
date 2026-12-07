import "../../styles/SEO.css";
import { Helmet } from "react-helmet";

const SEO = ({
  title = "Appel Neumáticos Showroom | Encarnacion, Paraguay",
  description = "Cubiertas para auto, moto y camioneta en Encarnacion. Consulta directa por WhatsApp desde la web.",
  keywords = "Neumáticos, cubiertas, encarnacion, paraguay, whatsapp",
  ogImage = "https://appelneumaticos.com/logo.png",
  twitterImage = "https://appelneumaticos.com/logo.png",
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="es_PY" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={twitterImage} />
    </Helmet>
  );
};

export default SEO;
