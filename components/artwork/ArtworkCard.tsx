import type { Painting } from "@/types/painting";
import { getPaintingImageUrl } from "@/lib/storage";

interface ArtworkCardProps {
  painting: Painting;
}

export default function ArtworkCard({ painting }: ArtworkCardProps) {
  const title = painting.name || "Untitled";

  const year = painting.year !== null ? Math.floor(painting.year) : null;

  const dimensions = painting.demin
    ?.replace(/"/g, "")
    .split(/x|×/i)
    .map((value) => value.trim())
    .join(" × ");

  return (
    <article className="artwork-card">
      {painting.image && (
        <img
          className="artwork-image"
          src={getPaintingImageUrl(painting.image)}
          alt={title}
          loading="lazy"
          decoding="async"
        />
      )}

      <div className="artwork-info">
        <h3>{title}</h3>

        <p>{[dimensions, year].filter(Boolean).join(" · ")}</p>
      </div>
    </article>
  );
}
