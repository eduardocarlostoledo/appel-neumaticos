import { Link } from "react-router-dom";
import autoImage from "../../images/cars/supra.webp";
import motoImage from "../../images/cars/r1.webp";
import pickupImage from "../../images/cars/hilux.webp";

export const VehicleTypeSection = () => {
  const vehicleTypes = [
    {
      name: "Autos",
      image: autoImage,
      alt: "Cubiertas para autos en Encarnación",
      description: "Opciones para ciudad, ruta y uso familiar con consulta rápida.",
      link: "/autos/cubiertas",
    },
    {
      name: "Motos",
      image: motoImage,
      alt: "Cubiertas para motos en Encarnación",
      description: "Alto rendimiento, alta cilindrada y enduro con foco en agarre.",
      link: "/motos/cubiertas",
    },
    {
      name: "Camionetas",
      image: pickupImage,
      alt: "Cubiertas para camionetas y pickup en Encarnación",
      description: "Soluciones para trabajo, carga y ruta con resistencia y tracción.",
      link: "/camioneta-pickup/cubiertas",
    },
  ];

  return (
    <section className="seo-panel seo-panel-inner">
      <div className="seo-header">
        <span className="seo-kicker">Tipos de vehículo</span>
        <h2 className="seo-title">
          Elegí tu vehículo y consultá en un clic
        </h2>
        <p className="seo-copy">
          Entrá a la categoría de tu vehículo o escribinos directo por WhatsApp.
        </p>
      </div>

      <div className="seo-grid-3">
        {vehicleTypes.map((vehicle) => (
          <article
            key={vehicle.name}
            className="seo-card"
          >
            <div className="seo-card-media">
              <img loading="lazy" src={vehicle.image} alt={vehicle.alt} />
            </div>
            <div className="seo-card-body">
              <h3>Cubiertas para {vehicle.name.toLowerCase()}</h3>
              <p>{vehicle.description}</p>
              <div className="seo-card-links">
                <Link className="seo-link seo-link-primary" to={vehicle.link}>
                  Ver categoría
                </Link>
                <span className="seo-link seo-link-secondary">Consulta rápida</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
