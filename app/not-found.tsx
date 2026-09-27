import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page not found",
  description: "The requested Gar AI Labs page could not be found.",
};

export default function NotFound() {
  return (
    <main className="simple-page">
      <Navbar />
      <section className="not-found gar-container">
        <strong className="notfound-number" aria-label="Error 404">404</strong>
        <div><p className="gar-overline">Page not found</p><h1>This page could not be found.</h1><p>The link may be old, or the page may have moved.</p><Link href="/" className="gar-arrow-link">Return home →</Link></div>
      </section>
      <Footer />
    </main>
  );
}
