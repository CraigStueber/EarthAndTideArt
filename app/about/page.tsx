import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About the Artist",
  description:
    "Meet Megan, the artist behind Earth & Tide Art, and explore the inspiration, creativity, and connection to nature behind her artwork.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Meet Megan | Earth & Tide Art",
    description: "Discover the artist and inspiration behind Earth & Tide Art.",
    images: [
      {
        url: "/images/artist/MegBeeTable.jpg",
        width: 2040,
        height: 1536,
        alt: "Megan, the artist behind Earth & Tide Art",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Page introduction */}

      <section className={styles.pageIntro}>
        <div className="container">
          <p className="eyebrow">Behind the Canvas</p>

          <h1>
            The artist behind
            <em> the art.</em>
          </h1>

          <p className={styles.subtitle}>
            A little about me, my creativity, and the world that inspires me.
          </p>

          <div className={styles.divider} aria-hidden="true" />
        </div>
      </section>

      {/* Meet Megan */}

      <section className={styles.introduction}>
        <div className={`container ${styles.split}`}>
          <figure className={`${styles.photo} ${styles.mainPhoto}`}>
            <Image
              src="/images/artist/MegBeeTable.jpg"
              alt="Megan smiling at an outdoor table with a small stuffed bee."
              width={2040}
              height={1536}
              sizes="(max-width: 800px) 100vw, 50vw"
              priority
              unoptimized
            />
          </figure>

          <div className={styles.storyContent}>
            <p className="eyebrow">A Little About Me</p>

            <h2>Hi, I&apos;m Megan.</h2>

            <p>
              Welcome to Earth &amp; Tide Art, my little corner of the world
              where creativity, curiosity, and a love for nature come together.
            </p>

            <p>
              Through my artwork, I explore the beauty of the natural world,
              from the creatures that inhabit our oceans to the wildlife,
              colors, and details found all around us.
            </p>

            <p>
              I hope my paintings encourage you to slow down, look a little
              closer, and discover something beautiful in the world we share.
            </p>

            <p className={styles.signature}>Megan</p>
          </div>
        </div>
      </section>

      {/* Creative journey */}

      <section className={`${styles.storySection} section-alt`}>
        <div className={`container ${styles.split} ${styles.reverse}`}>
          <figure className={`${styles.photo} ${styles.portrait}`}>
            <Image
              src="/images/artist/MegBooBoo.jpg"
              alt="Megan standing beside an old stone wall."
              width={1542}
              height={2048}
              sizes="(max-width: 800px) 100vw, 40vw"
              unoptimized
            />
          </figure>

          <div className={styles.storyContent}>
            <p className="eyebrow">My Story</p>

            <h2>The creative journey.</h2>

            <p>
              Art offers a way to explore the world through a different
              perspective. A painting can capture more than what something looks
              like; it can also express how it makes us feel.
            </p>

            <p>
              My collection brings together familiar elements of nature with
              imagination, symbolism, and color. Each piece is an opportunity to
              explore something different.
            </p>

            <p>
              Earth &amp; Tide Art is a home for that creativity and a place to
              share it with others.
            </p>
          </div>
        </div>
      </section>

      {/* Inspiration */}

      <section className={styles.storySection}>
        <div className={`container ${styles.split}`}>
          <figure className={`${styles.photo} ${styles.portrait}`}>
            <Image
              src="/images/artist/MegVenice.jpg"
              alt="Megan smiling on a bridge overlooking a canal in Venice."
              width={1542}
              height={2048}
              sizes="(max-width: 800px) 100vw, 40vw"
              unoptimized
            />
          </figure>

          <div className={styles.storyContent}>
            <p className="eyebrow">Finding Inspiration</p>

            <h2>A world worth exploring.</h2>

            <p>
              There is so much beauty in the world, from the familiar sights of
              everyday life to the unexpected discoveries we make when exploring
              somewhere new.
            </p>

            <p>
              The ocean, wildlife, changing landscapes, and the remarkable
              diversity of nature offer endless possibilities for artistic
              expression.
            </p>

            <p>
              Sometimes the most interesting things are the ones we might
              otherwise overlook. Art gives us a reason to notice them.
            </p>
          </div>
        </div>
      </section>

      {/* Brand story */}

      <section className={styles.brandStory}>
        <div className="container">
          <div className={styles.brandStoryInner}>
            <Image
              src="/eNtLogo.png"
              alt=""
              width={160}
              height={160}
              className={styles.brandLogo}
              unoptimized
            />

            <p className="eyebrow">The Meaning Behind the Name</p>

            <h2>Everything is connected.</h2>

            <p>Earth and tide. Land and sea. Nature and imagination.</p>

            <p>
              Earth &amp; Tide Art celebrates the connections between the living
              world, our surroundings, and the creativity they inspire.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery and contact */}

      <section className={styles.closing}>
        <div className="container">
          <div className={styles.closingInner}>
            <p className="eyebrow">From My World to Yours</p>

            <h2>Explore my world through art.</h2>

            <p>
              Thank you for taking the time to get to know me. I invite you to
              explore my paintings, discover your favorites, and find something
              that speaks to you.
            </p>

            <div className={styles.actions}>
              <Link href="/gallery" className="button">
                Explore the Gallery
                <span aria-hidden="true">→</span>
              </Link>

              <Link href="/contact" className="button button-secondary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
