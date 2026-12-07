import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { canonicalFor, getRoutes } from "./routes.js";

const KNOWN = new Set(getRoutes());

// Single source of truth for canonical + og:url. Rendered after <Routes>
// so it overrides any value a page might still set.
const Canonical = () => {
  const { pathname } = useLocation();
  const url = canonicalFor(pathname);
  // Unknown URLs render the noindex 404: no canonical pointing at them.
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (!KNOWN.has(clean)) return null;
  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default Canonical;
