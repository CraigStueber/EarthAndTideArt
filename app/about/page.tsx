import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About the Artist",
  description:
    "Meet Megan Stueber, the San Diego artist behind Earth & Tide Art. Discover her passion for nature, wildlife, conservation, and creating art with purpose.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Meet Megan | Earth & Tide Art",
    description:
      "Inspired by nature. Created with purpose. Discover the artist and mission behind Earth & Tide Art.",
    url: "/about",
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
            A little about me, the world that inspires me, and why I create art
            with purpose.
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
              I&apos;m an artist based in San Diego, California, with a passion
              for the natural world and the incredible creatures that call it
              home.
            </p>

            <p>
              For me, painting is more than an expression of creativity.
              It&apos;s a way to celebrate the beauty of our planet, share its
              stories, and encourage others to see the world a little
              differently.
            </p>

            <p>
              I hope my artwork brings you joy, sparks your curiosity, and
              inspires a deeper connection with the world we share.
            </p>

            <p className={styles.signature}>Megan</p>
          </div>
        </div>
      </section>

      {/* Art with a purpose */}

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
            <p className="eyebrow">My Mission</p>

            <h2>Art with a purpose.</h2>

            <p>
              I believe art can do more than decorate a space. It can make us
              feel something, start a conversation, and encourage us to look
              more closely at the world around us.
            </p>

            <p>
              Our planet is filled with extraordinary life, from the creatures
              beneath our oceans to the wildlife that inhabits our forests and
              landscapes. Yet so much of that beauty is vulnerable to the
              changes taking place around us.
            </p>

            <p>
              I create art to raise awareness of these challenges while
              celebrating what makes our natural world so remarkable.
            </p>

            <p>
              My hope is that the connection we feel through art can inspire us
              to care a little more deeply about protecting our planet and the
              life it sustains.
            </p>
          </div>
        </div>
      </section>

      {/* Finding inspiration */}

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
              Inspiration can be found almost anywhere. From exploring somewhere
              new to spending time by the ocean or simply noticing the little
              things in everyday life, there is always something waiting to be
              discovered.
            </p>

            <p>
              Nature is filled with extraordinary colors, patterns, textures,
              and stories. Some are immediately visible, while others remain
              hidden beneath the surface.
            </p>

            <p>
              Through color, imagination, and storytelling, I bring elements of
              the natural world together in ways that invite curiosity and
              encourage a different perspective.
            </p>

            <p>
              Sometimes the most remarkable things are the ones we might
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

            <p>Earth and tide. Land and sea. Creativity and conservation.</p>

            <p>
              Earth &amp; Tide Art represents the connection between humanity
              and nature, and the role creativity can play in bringing us closer
              to the world around us.
            </p>

            <p>
              The health of our oceans, the diversity of our wildlife, and the
              beauty of our landscapes are all part of a shared story.
            </p>

            <p>
              Through my artwork, I hope to celebrate those connections, raise
              awareness, and remind us that this extraordinary planet is worth
              protecting.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery and contact */}

      <section className={styles.closing}>
        <div className="container">
          <div className={styles.closingInner}>
            <p className="eyebrow">From My World to Yours</p>

            <h2>
              Inspired by nature.
              <br />
              Created with purpose.
            </h2>

            <p>
              Thank you for taking the time to get to know me and the meaning
              behind my artwork.
            </p>

            <p>
              I invite you to explore my collection, discover the stories behind
              the paintings, and find something that speaks to you.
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
