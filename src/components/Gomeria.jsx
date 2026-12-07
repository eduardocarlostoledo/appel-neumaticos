import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import RouteLanding from "./RouteLanding.jsx";
import { appelInquiryMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";
import "../styles/Gomeria.css";

const SERVICES = [
  {
    title: "Venta y colocación de cubiertas",
    copy: "Auto, moto, camioneta y pickup. Michelin, Pirelli, Bridgestone, Dunlop, Firestone y más. Te confirmamos medida y stock antes de que vengas.",
    link: { to: "/autos/cubiertas", label: "Ver cubiertas" },
  },
  {
    title: "Balanceo",
    copy: "Si sentís vibración en el volante o acabás de cambiar cubiertas, el balanceo evita desgaste irregular y mejora el confort.",
    link: { to: "/servicios/balanceo", label: "Ver balanceo" },
  },
  {
    title: "Alineación",
    copy: "Si el vehículo tira hacia un lado o las cubiertas se gastan de un solo costado, conviene revisar la alineación.",
    link: { to: "/servicios/alineacion", label: "Ver alineación" },
  },
  {
    title: "Cubiertas para moto",
    copy: "Especialistas en motos de alta cilindrada, enduro, trail y scooter. Asesoramiento según uso y medida.",
    link: { to: "/motos/cubiertas", label: "Ver motos" },
  },
];

const Gomeria = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Helmet>
        <title>Gomería en Encarnación, Paraguay | Cubiertas, Balanceo y Alineación</title>
        <meta
          name="description"
          content="Gomería en Encarnación a 300 m de la aduana con Posadas: venta y colocación de cubiertas, balanceo y alineación para auto, moto y camioneta. Consultá por WhatsApp."
        />
      </Helmet>

      <RouteLanding
        badge="Gomería en Encarnación"
        title="Gomería en Encarnación: cubiertas, balanceo y alineación"
        description="Appel Neumáticos Showroom está sobre la rotonda de la Ruta Internacional, a 300 metros de la aduana con Posadas. Vendemos y colocamos cubiertas, y hacemos balanceo y alineación. Escribinos por WhatsApp y te confirmamos disponibilidad."
        points={["Auto, moto y camioneta", "A 300 m de la aduana", "Lunes a sábado"]}
        metrics={[
          { value: "300 m", label: "de la aduana" },
          { value: "Lun a sáb", label: "hasta las 17:30" },
          { value: "WhatsApp", label: "consulta directa" },
        ]}
        ctaPrimary={{
          label: "Consultar por WhatsApp",
          href: buildWhatsAppUrl(appelInquiryMessage("servicio de gomería")),
          target: "_blank",
          rel: "noopener noreferrer",
        }}
        ctaSecondary={{
          label: "Cómo llegar",
          href: "/sucursales",
        }}
      />

      <section className="gom-section" aria-labelledby="gom-services-title">
        <div className="gom-inner">
          <h2 id="gom-services-title" className="gom-title">
            Servicios de gomería
          </h2>
          <ul className="gom-grid">
            {SERVICES.map((service) => (
              <li key={service.title} className="gom-card">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <Link to={service.link.to}>{service.link.label} →</Link>
              </li>
            ))}
          </ul>

          <div className="gom-note">
            <h2 className="gom-title">¿Venís desde Posadas?</h2>
            <p>
              Cruzás el puente, pasás la aduana y en 300 metros estás en el local. Mandanos
              la medida por WhatsApp antes de cruzar y te esperamos con las cubiertas
              listas para colocar.{" "}
              <Link to="/neumaticos-para-argentinos">Más info para clientes de Argentina</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gomeria;
