"use client";

import { useEffect, useState } from "react";
import { getPaintings } from "@/lib/paintings";
import { getPaintingImageUrl } from "@/lib/storage";
import type { Painting } from "@/types/painting";

export default function TestPage() {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPaintings()
      .then(setPaintings)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading paintings...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Supabase Image Test</h1>

      <p className="mt-4">Paintings found: {paintings.length}</p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {paintings.map((painting) => (
          <article key={painting.id}>
            {painting.image && (
              <img
                src={getPaintingImageUrl(painting.image)}
                alt={painting.name || "Untitled artwork"}
                className="h-auto w-full"
                loading="lazy"
              />
            )}

            <h2 className="mt-3 text-xl font-semibold">{painting.name}</h2>

            <p>{painting.demin}</p>

            <p>{painting.year !== null ? Math.floor(painting.year) : ""}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
