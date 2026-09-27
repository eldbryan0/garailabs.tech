import "./styles.css";
import "./premium.css";
import "./motion.css";
import { GeistSans } from "geist/font/sans";
import { MotionProvider } from "@/components/motion/MotionProvider";
import StructuredData from "@/components/StructuredData";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const sans = GeistSans;

export const viewport = {
  themeColor: "#F3F1E9",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: {
    default: "Gar AI Labs — Building Intelligence | Research-Driven AI Systems",
    template: "%s | Gar AI Labs",
  },
  description:
    "Gar AI Labs builds research-driven, production-grade AI: from GAIA autonomous quantitative trading models to AgriVil campus farm logistics and KNUST Bazaar micro-economies in Ghana.",
  keywords: [
    "Gar AI Labs",
    "Artificial Intelligence",
    "Quantitative Machine Learning",
    "GAIA Organism",
    "AgriVil Market",
    "KNUST Bazaar",
    "Ewoke Lenny Bryan",
    "AI Research Ghana",
    "Conformal Prediction",
    "Autonomous Microstructure Models",
    "Kumasi Tech",
  ],
  authors: [{ name: "Ewoke Lenny Bryan", url: "https://www.garailabs.tech" }],
  creator: "Ewoke Lenny Bryan",
  publisher: "Gar AI Labs",
  metadataBase: new URL("https://www.garailabs.tech"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Gar AI Labs — Building Intelligence | Research-Driven AI Systems",
    description:
      "Research-driven AI laboratory building evidence-gated predictive systems, community agri-tech logistics, and open tools.",
    url: "https://www.garailabs.tech",
    siteName: "Gar AI Labs",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gar AI Labs — Research-Driven AI Laboratory",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gar AI Labs — Building Intelligence",
    description:
      "Research-driven AI laboratory building evidence-gated predictive systems, community agri-tech logistics, and open tools.",
    creator: "@el_dbryan",
    images: [
      {
        url: "/og-image.png",
        alt: "Gar AI Labs — Research-Driven AI Laboratory",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/gar-logo.png", type: "image/png" },
    ],
    shortcut: "/gar-logo.png",
    apple: "/gar-logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} font-sans`}>
      <head>
        <link rel="icon" href="/gar-logo.png" />
        <StructuredData />
      </head>
      <body>
        <GoogleAnalytics />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
