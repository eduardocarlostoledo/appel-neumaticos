import productInfo from "../data/productInfo.js";

export const SITE_URL = "https://appelneumaticos.com";

// Indexable routes. Keep in sync with <Routes> in App.jsx.
export const STATIC_ROUTES = [
  "/",
  "/autos/cubiertas",
  "/motos/cubiertas",
  "/camioneta-pickup/cubiertas",
  "/servicios/balanceo",
  "/servicios/alineacion",
  "/gomeria-encarnacion",
  "/marcas-appel-neumaticos-showroom",
  "/marcas/michelin",
  "/marcas/pirelli",
  "/marcas/bridgestone",
  "/neumaticos-para-argentinos",
  "/guias",
  "/guias/como-elegir-cubierta-moto-alta-cilindrada",
  "/guias/michelin-vs-pirelli-diferencias",
  "/sucursales",
  "/quienes-somos",
  "/contacto",
  "/politica-de-privacidad",
];

export const getRoutes = () => {
  const productRoutes = productInfo.map((p) => `/productos/${p.id}`);
  return [...new Set([...STATIC_ROUTES, ...productRoutes])];
};

export const canonicalFor = (pathname) => {
  const clean = pathname.replace(/\/+$/, "");
  return clean ? `${SITE_URL}${clean}` : `${SITE_URL}/`;
};
