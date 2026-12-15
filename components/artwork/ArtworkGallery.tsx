"use client";

import { useEffect, useState } from "react";
import { getPaintings } from "@/lib/paintings";
import type { Painting } from "@/types/painting";
import ArtworkCard from "./ArtworkCard";
import ArtworkSkeleton from "@/components/ui/ArtworkSkeleton";

interface ArtworkGalleryProps {
  limit?: number;
}

export default function ArtworkGallery({ limit }: ArtworkGalleryProps) {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    getPaintings()
      .then((data) => {
        if (active) {
          setPaintings(data);
        }
      })
      .catch((err) => {
        console.error("Unable to load artwork:", err);

        if (active) {
          setError(true);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setError(false);
    setLoading(true);
    setAttempt((previous) => previous + 1);
  }

  if (loading) {
    return <ArtworkSkeleton count={limit ?? 6} />;
  }

  if (error) {
    return (
      <div className="gallery-message" role="alert">
        <p>We couldn&apos;t load the artwork right now. Please try again.</p>

        <button className="button" onClick={retry}>
          Try Again
        </button>
      </div>
    );
  }

  if (!paintings.length) {
    return (
      <p className="gallery-message">No artwork is currently available.</p>
    );
  }

  const visiblePaintings =
    limit === undefined ? paintings : paintings.slice(0, limit);

  return (
    <div className="artwork-grid">
      {visiblePaintings.map((painting) => (
        <ArtworkCard key={painting.id} painting={painting} />
      ))}
    </div>
  );
}
