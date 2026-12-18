import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Get in Touch</p>

          <h1>Let&apos;s connect.</h1>

          <p>
            Have a question about my artwork? I would love to hear from you.
          </p>
        </header>

        <a href="mailto:megan@earthandtideart.com" className="button">
          Email Megan
        </a>
      </div>
    </section>
  );
}
