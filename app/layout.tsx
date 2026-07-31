import "./styles.css";
import "./motion.css";
import { Geist } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";

const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport = {
  themeColor: "#0a0a0a",
};

export const metadata = {
  title: "Gar AI Labs -- Building Intelligence",
  description:
    "Gar AI Labs builds research-driven, production-grade AI: from original models to shipped products that solve real problems in our community.",
  metadataBase: new URL("https://www.garailabs.tech"),
  openGraph: {
    title: "Gar AI Labs -- Building Intelligence",
    description:
      "Research-driven AI lab. Original models, shipped products, applied intelligence.",
    url: "https://www.garailabs.tech",
    siteName: "Gar AI Labs",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gar AI Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gar AI Labs -- Building Intelligence",
    description:
      "Research-driven AI lab. Original models, shipped products, applied intelligence.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/gar-logo.png",
    apple: "/gar-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <head>
        <link rel="icon" href="/gar-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
