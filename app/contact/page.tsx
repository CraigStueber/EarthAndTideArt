import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Megan, the artist behind Earth & Tide Art, for artwork inquiries, collaborations, exhibitions, and general questions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Get in Touch</p>

          <h1>Let&apos;s connect.</h1>

          <p>
            Have a question about my artwork, an upcoming exhibition, or an
            opportunity to collaborate? I would love to hear from you.
          </p>
        </header>

        <div>
          <h3>Email</h3>

          <a
            href="mailto:megan@earthandtideart.com"
            style={{
              color: "var(--deep-blue)",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              overflowWrap: "anywhere",
            }}
          >
            megan@earthandtideart.com
          </a>
        </div>
      </div>
    </section>
  );
}
