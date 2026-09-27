import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Privacy", description: "Privacy practices for Gar AI Labs." };

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Navbar />
      <article className="gar-container legal-copy">
        <p className="gar-overline">Last updated · August 2026</p>
        <h1>Privacy, in plain language.</h1>
        <p className="legal-lede">This site is designed to collect as little as possible. The contact form opens your email application; it does not send or store the message on this website.</p>
        <h2>What this site may receive</h2>
        <p>Standard server logs may include an IP address, browser type, requested page, and time of access. If analytics are enabled, their use is limited to understanding which pages are useful.</p>
        <h2>What you send us</h2>
        <p>If you email us, we receive the information you choose to include so we can reply. We do not sell, rent, or trade that information.</p>
        <h2>Questions</h2>
        <p>For a data question or deletion request, email <a href="mailto:garailabs@gmail.com">garailabs@gmail.com</a>.</p>
        <Link href="/" className="gar-arrow-link">Return home <span>→</span></Link>
      </article>
      <Footer />
    </main>
  );
}
