import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Earth &amp; Tide Art</p>

          <p className="footer-description">
            Art inspired by the natural world.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">About the Artist</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Earth &amp; Tide Art. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
