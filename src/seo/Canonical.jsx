import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { canonicalFor } from "./routes.js";

// Single source of truth for canonical + og:url. Rendered after <Routes>
// so it overrides any value a page might still set.
const Canonical = () => {
  const { pathname } = useLocation();
  const url = canonicalFor(pathname);
  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default Canonical;
