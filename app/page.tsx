import Link from "next/link";
import ArtworkGallery from "@/components/artwork/ArtworkGallery";
import { getPaintingImageUrl } from "@/lib/storage";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <p className="eyebrow">Art for a world worth protecting</p>

            <h1>
              Inspired by nature.
              <em> Created with purpose.</em>
            </h1>

            <p className={styles.heroDescription}>
              Through vibrant colors and meaningful storytelling, my artwork
              celebrates the beauty of our planet, raises awareness of its
              challenges, and invites us to protect the world we share.
            </p>

            <div className={styles.heroActions}>
              <Link href="/gallery" className="button">
                Explore the Gallery
                <span aria-hidden="true">→</span>
              </Link>

              <Link href="/about" className="button button-secondary">
                Meet the Artist
              </Link>
            </div>
          </div>

          <figure className={styles.heroArtwork}>
            <img
              src={getPaintingImageUrl("TheBleaching.jpg")}
              alt="The Bleaching, a colorful sea turtle
    swimming above bleached coral."
              fetchPriority="high"
            />

            <figcaption>
              The Bleaching · Acrylic · 24 × 24 inches · 2024
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading text-center">
            <p className="eyebrow">Discover the collection</p>

            <h2>A world worth protecting.</h2>

            <p>
              Explore a collection of artwork celebrating the beauty, diversity,
              and vulnerability of our natural world.
            </p>
          </div>

          <ArtworkGallery limit={3} />

          <div className={styles.sectionAction}>
            <Link href="/gallery" className="button button-secondary">
              View the Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.artistIntro}>
            <p className="eyebrow">Behind the canvas</p>

            <h2>More than a painting.</h2>

            <p>
              Every painting has a story and every story has the potential to
              inspire change. Meet Megan, the artist behind Earth &amp; Tide
              Art, and discover how her passion for nature and conservation
              shapes her creative journey.
            </p>

            <Link href="/about" className="button">
              Get to Know Megan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
