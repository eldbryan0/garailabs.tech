import "./styles.css";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata = {
  title: "Gar AI Labs",
  description: "Building Intelligence through research-driven technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${serif.variable}`}>
      <head>
        <link rel="icon" href="/gar-logo.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
