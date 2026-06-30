import { Helmet } from 'react-helmet-async';

export function SEO({ title, description, keywords, ogImage }) {
  const fullTitle = title ? `${title} | Mahalaxmi Electrical Industry` : 'Mahalaxmi Electrical Industry | Motors & Pumps Delhi';
  const desc = description || 'Delhi-based manufacturer of premium electrical motors and pumps. 30+ years serving industries across India.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <link rel="canonical" href={window.location.href} />
    </Helmet>
  );
}
