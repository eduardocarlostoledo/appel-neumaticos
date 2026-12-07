import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "../../src/styles/Navbar.css";
import logo from "../images/logo.webp";
import { appelInquiryMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";

const LINKS = [
  { to: "/autos/cubiertas", label: "Autos" },
  { to: "/motos/cubiertas", label: "Motos" },
  { to: "/camioneta-pickup/cubiertas", label: "Camionetas" },
  { to: "/marcas-appel-neumaticos-showroom", label: "Marcas" },
  { to: "/neumaticos-para-argentinos", label: "Desde Argentina" },
  { to: "/sucursales", label: "Cómo llegar" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <nav className="site-nav-inner" aria-label="Principal">
        <Link to="/" className="site-nav-brand" onClick={close}>
          <img src={logo} alt="" width="44" height="44" className="site-nav-logo" />
          <span className="site-nav-brand-text">
            <strong>Appel Neumáticos</strong>
            <small>Showroom · Encarnación</small>
          </span>
        </Link>

        <button
          type="button"
          className="site-nav-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-nav-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <ul id="site-nav-menu" className={`site-nav-menu ${menuOpen ? "is-open" : ""}`}>
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} onClick={close}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={buildWhatsAppUrl(appelInquiryMessage("contacto desde el menú principal"))}
              className="site-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
