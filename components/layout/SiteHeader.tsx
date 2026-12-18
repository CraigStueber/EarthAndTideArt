import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "About the Artist", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand" aria-label="Earth & Tide Art — Home">
          <Image
            src="/eNtLogo.png"
            alt=""
            className="brand-mark"
            width={64}
            height={64}
            unoptimized
          />

          <div className="brand-wordmark" aria-hidden="true">
            <span className="brand-name">
              <span className="brand-earth">Earth</span>
              <span className="brand-ampersand"> &amp; </span>
              <span className="brand-tide">Tide</span>
            </span>

            <span className="brand-art">ART</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
