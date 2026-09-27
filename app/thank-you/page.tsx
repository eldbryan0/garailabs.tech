import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Thank you", robots: { index: false, follow: true } };

export default function ThankYouPage() {
  return (
    <main className="simple-page">
      <Navbar />
      <section className="simple-message gar-container">
        <p className="gar-overline">Message ready</p>
        <h1>Thank you. The next step is yours.</h1>
        <p>Your email application should now be open with the message prepared. Send it when you are ready, and we will take it from there.</p>
        <div><Link href="/#work" className="gar-arrow-link">Explore the work →</Link><Link href="/" className="gar-arrow-link">Return home →</Link></div>
      </section>
      <Footer />
    </main>
  );
}
