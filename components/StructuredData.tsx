import React from "react";

export default function StructuredData() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ResearchOrganization", "Organization"],
    "@id": "https://www.garailabs.tech/#organization",
    name: "Gar AI Labs",
    alternateName: ["Gar Labs", "Gar AI"],
    url: "https://www.garailabs.tech",
    logo: "https://www.garailabs.tech/gar-logo.png",
    image: "https://www.garailabs.tech/og-image.png",
    description:
      "Gar AI Labs is a research-driven AI laboratory building evidence-gated predictive models, campus agri-tech logistics platforms, and open research tools.",
    email: "garailabs@gmail.com",
    telephone: "+233-59-659-3692",
    founder: {
      "@type": "Person",
      name: "Ewoke Lenny Bryan",
      jobTitle: "Founder & Lead AI Systems Researcher",
      url: "https://www.linkedin.com/in/ewoke-lenny-bryan",
      sameAs: [
        "https://github.com/dbryan-tech",
        "https://x.com/el_dbryan",
        "https://www.linkedin.com/in/ewoke-lenny-bryan"
      ]
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "KNUST Commercial Area, Tech Junction",
      addressLocality: "Kumasi",
      addressRegion: "Ashanti Region",
      postalCode: "00233",
      addressCountry: "GH"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.6745,
      longitude: -1.5716
    },
    hasMap: "https://maps.google.com/?q=6.6745,-1.5716",
    sameAs: [
      "https://github.com/dbryan-tech",
      "https://x.com/el_dbryan",
      "https://www.linkedin.com/in/ewoke-lenny-bryan"
    ],
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "15:00"
      }
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Quantitative Machine Learning",
      "Market Microstructure",
      "Conformal Prediction",
      "Agricultural Supply Chain Logistics",
      "Peer-to-Peer Campus Micro-Economies",
      "ROCm & AMD MI300X Acceleration"
    ],
    makesOffer: [
      {
        "@type": "Offer",
        name: "GAIA Organism Quantitative Microstructure Model",
        description: "Evidence-gated directional ML trading engine with 30-minute lead-time validation."
      },
      {
        "@type": "Offer",
        name: "AgriVil Campus Agricultural Logistics Network",
        description: "Direct-to-consumer campus farm produce distribution system in Ghana."
      },
      {
        "@type": "Offer",
        name: "KNUST Bazaar Peer-to-Peer Campus Marketplace",
        description: "Decentralized, verified student micro-economy trading ecosystem."
      }
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.garailabs.tech/#website",
    url: "https://www.garailabs.tech",
    name: "Gar AI Labs",
    description: "Building Intelligence -- Research-driven, student-built artificial intelligence.",
    publisher: {
      "@id": "https://www.garailabs.tech/#organization"
    },
    inLanguage: "en-US"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
