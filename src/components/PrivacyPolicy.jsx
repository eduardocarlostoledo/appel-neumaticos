import { Helmet } from "react-helmet";
import RouteLanding from "./RouteLanding.jsx";
import { appelInquiryMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";
import "../styles/Gomeria.css";

const SECTIONS = [
  {
    title: "Qué datos recopilamos",
    body: "Este sitio no tiene formularios ni cuentas de usuario: no te pedimos nombre, email ni teléfono en la web. Si nos escribís por WhatsApp, esa conversación se rige por las políticas de WhatsApp y solo usamos tus datos para responder tu consulta.",
  },
  {
    title: "Analítica y cookies",
    body: "Usamos Google Tag Manager y Google Analytics para saber cuántas personas visitan el sitio, qué páginas ven y qué botones de contacto usan (WhatsApp, teléfono, mapa). Google puede usar cookies y recopilar datos técnicos como el tipo de dispositivo, el navegador y la ubicación aproximada. No usamos esta información para identificarte personalmente.",
  },
  {
    title: "Cómo desactivarlo",
    body: "Podés bloquear o borrar las cookies desde la configuración de tu navegador, o instalar el complemento oficial de inhabilitación de Google Analytics. El sitio sigue funcionando igual.",
  },
  {
    title: "Enlaces externos",
    body: "El sitio enlaza a WhatsApp, Google Maps, Instagram, Facebook y TikTok. Al usarlos, aplican las políticas de privacidad de cada servicio.",
  },
  {
    title: "Contacto",
    body: "Por cualquier consulta sobre tus datos escribinos a info@appelneumaticos.com o por WhatsApp.",
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Política de privacidad | Appel Neumáticos Showroom</title>
        <meta
          name="description"
          content="Política de privacidad de Appel Neumáticos Showroom: qué datos usa el sitio, analítica con Google Analytics, cookies y cómo desactivarlas."
        />
      </Helmet>

      <RouteLanding
        badge="Política de privacidad"
        title="Política de privacidad"
        description="Cómo usa tus datos el sitio appelneumaticos.com. Última actualización: diciembre de 2026."
        ctaPrimary={{
          label: "Consultar por WhatsApp",
          href: buildWhatsAppUrl(appelInquiryMessage("política de privacidad")),
          target: "_blank",
          rel: "noopener noreferrer",
        }}
        ctaSecondary={{
          label: "Volver al inicio",
          href: "/",
        }}
      />

      <section className="gom-section">
        <div className="gom-inner">
          <ul className="gom-grid">
            {SECTIONS.map((section) => (
              <li key={section.title} className="gom-card">
                <h2 className="gom-card-heading">{section.title}</h2>
                <p>{section.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
