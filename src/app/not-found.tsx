import Link from "next/link";
import { Home, Mail } from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import "@/components/v2-component/home/home.css";
import "@/components/v2-component/legal/legal-page-v2.css";
import "./not-found.css";

export default function NotFound() {
  return (
    <div className="v2">
      <V2Header />
      <main className="v2-not-found-main">
        <section className="v2-legal-hero v2-not-found">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-legal-hero__inner">
            <p className="v2-not-found__code" aria-hidden="true">404</p>
            <h1>Page not found</h1>
            <p className="v2-legal-hero__sub">
              This page doesn&apos;t exist or may have been moved. Let&apos;s get you back on track.
            </p>
            <div className="v2-actions">
              <Link href="/" className="v2-btn v2-btn-light">
                <Home size={16} />
                Back to Home
              </Link>
              <Link href="/book-a-call" className="v2-btn v2-btn-ghost">
                <Mail size={16} />
                Contact Support
              </Link>
            </div>
          </div>
        </section>
      </main>
      <V2Footer />
    </div>
  );
}
