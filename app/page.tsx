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
            <p className="eyebrow">Inspired by the natural world</p>

            <h1>
              Where nature meets
              <em> imagination.</em>
            </h1>

            <p className={styles.heroDescription}>
              Discover a world of wildlife, wonder, and connection through
              original artwork.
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
              src={getPaintingImageUrl("blueHeiron.jpg")}
              alt="Great Blue Heron by Earth & Tide Art"
              fetchPriority="high"
            />

            <figcaption>Great Blue Heron · 2025</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading text-center">
            <p className="eyebrow">Discover the collection</p>

            <h2>A glimpse into my world.</h2>

            <p>Explore some of my recent artwork.</p>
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

            <h2>Meet the artist.</h2>

            <p>
              Every painting has a story. Discover the inspiration and the
              person behind Earth &amp; Tide Art.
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
