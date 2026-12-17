import { Helmet } from "react-helmet-async";

const SITE_NAME = "Pindar";
const SITE_URL = "https://pindar.id"; // ganti dengan domain asli
const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.png`; // gambar share 1200x630

type SeoProps = {
  title: string;
  description: string;
  path?: string; // contoh: "/edukasi/cara-nabung"
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

const Seo = ({ title, description, path = "", image = DEFAULT_IMAGE, type = "website", noIndex = false }: SeoProps) => {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph (WhatsApp, Facebook, LinkedIn) */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="id_ID" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default Seo;
