import type { Metadata } from "next";
import ArtworkGallery from "@/components/artwork/ArtworkGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore the original artwork of Earth & Tide Art.",
};

export default function GalleryPage() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-heading text-center">
          <p className="eyebrow">The Collection</p>

          <h1>Gallery</h1>

          <p>
            A collection of artwork celebrating the beauty of our planet, the
            creatures that inhabit it, and the connections we share with the
            natural world.
          </p>
        </header>

        <ArtworkGallery />
      </div>
    </section>
  );
}
