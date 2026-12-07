import { useEffect } from "react";
import { Helmet } from "react-helmet";
import RouteLanding from "./RouteLanding.jsx";
import { appelInquiryMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";

const Alineacion = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Helmet>
        <title>Servicio de Alineación en Encarnación | Appel Neumáticos</title>
        <meta
          name="description"
          content="Alineación para autos y camionetas en Encarnación. Consultas por WhatsApp."
        />
      </Helmet>

      <RouteLanding
        badge="Servicio de alineación"
        title="Alineación para seguridad y desgaste parejo"
        description="Si sentís que el vehículo tira hacia un lado o cambiaste cubiertas, consulta por alineación. Coordinamos por WhatsApp."
        points={["Seguridad", "Desgaste parejo", "Confort"]}
        metrics={[
          { value: "Control", label: "mejor manejo" },
          { value: "Consumo", label: "más eficiente" },
          { value: "WhatsApp", label: "consulta directa" },
        ]}
        ctaPrimary={{
          label: "Pedir más información",
          href: buildWhatsAppUrl(appelInquiryMessage("servicio de alineación")),
          target: "_blank",
          rel: "noopener noreferrer",
        }}
        ctaSecondary={{
          label: "Ver ubicación",
          href: "/#sucursales",
        }}
      />
    </>
  );
};

export default Alineacion;
