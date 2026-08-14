import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Morrow — Useful objects, beautifully considered",
  description: "Considered goods for everyday rituals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="announcement">Complimentary shipping on orders over $100</div>
        <header className="site-header">
          <Link className="wordmark" href="/">MORROW</Link>
          <nav aria-label="Main navigation">
            <Link href="/#shop">Shop</Link>
            <Link href="/#story">Our story</Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button" aria-label="Search">⌕</button>
            <button className="bag-button" aria-label="Shopping bag">Bag <span>0</span></button>
          </div>
        </header>
        {children}
        <footer>
          <div className="footer-main">
            <div><Link className="footer-logo" href="/">MORROW</Link><p>Objects for a life well lived.</p></div>
            <div className="footer-links"><span>Information</span><Link href="/terms">Terms & Conditions</Link><Link href="/privacy">Privacy Policy</Link></div>
            <div className="newsletter"><span>Notes from Morrow</span><p>New objects, studio visits, and thoughtful things.</p><form><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Email address"/><button type="submit">Join</button></form></div>
          </div>
          <div className="footer-bottom"><span>© 2026 Morrow Goods</span><span>Made with intention</span></div>
        </footer>
      </body>
    </html>
  );
}
