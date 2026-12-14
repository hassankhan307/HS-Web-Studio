import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_KEYWORDS =
  "Hassan Khan, Muhammad Hassan Khan, HS Web Studio, web design, web design Karachi, web development, web developer Pakistan, POS system, retail POS software, point of sale system, Shopify developer, e-commerce website design, custom web applications";

export default function SEO({
  title = "HS Web Studio by Hassan Khan | Web Design, Development & POS Systems",
  description = "HS Web Studio by Muhammad Hassan Khan builds modern web design, high-performance websites, Shopify stores, custom web applications, and retail POS systems in Karachi and globally.",
  keywords = DEFAULT_KEYWORDS,
  canonical,
  schemaType = "ProfessionalService"
}) {
  const location = useLocation();
  const currentUrl = `https://hswebstudio.site${location.pathname}`;

  useEffect(() => {
    // Update Title
    document.title = title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    // Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = keywords;

    // Update Canonical URL
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonical || currentUrl;

    // Update OG & Twitter Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = description;
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = currentUrl;
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = title;
    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.content = description;

    // JSON-LD Schema
    let schemaScript = document.getElementById('schema-json-ld');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'schema-json-ld';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": schemaType,
      "name": "HS Web Studio",
      "alternateName": "HS Web Studio by Hassan Khan",
      "url": "https://hswebstudio.site/",
      "logo": "https://hswebstudio.site/assets/images/logo.png",
      "description": description,
      "founder": {
        "@type": "Person",
        "name": "Muhammad Hassan Khan",
        "alternateName": ["Hassan Khan", "Hassan Khan Web Developer"],
        "jobTitle": "Founder & Lead Web Developer",
        "url": "https://hswebstudio.site/about"
      },
      "knowsAbout": [
        "Web Design",
        "Web Development",
        "Point of Sale (POS) Systems",
        "Retail POS Software",
        "E-Commerce Development",
        "Shopify Development",
        "Custom Web Applications"
      ],
      "serviceType": [
        "Web Design",
        "Web Development",
        "Shopify E-Commerce",
        "Retail POS Systems",
        "Custom Web Applications"
      ],
      "telephone": "+92 331 2901930",
      "email": "hswebstudio3@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Karachi",
        "addressCountry": "PK"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "24.8607",
        "longitude": "67.0011"
      },
      "sameAs": [
        "https://www.instagram.com/has_sanwebstudio/",
        "https://github.com/hassankhan307/HS-Web-Studio"
      ],
      "priceRange": "$$"
    };

    schemaScript.text = JSON.stringify(structuredData);
  }, [title, description, keywords, canonical, currentUrl, schemaType]);

  return null;
}
