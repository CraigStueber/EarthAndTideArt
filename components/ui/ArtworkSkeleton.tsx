interface ArtworkSkeletonProps {
  count?: number;
}

export default function ArtworkSkeleton({ count = 6 }: ArtworkSkeletonProps) {
  return (
    <div role="status">
      <span className="sr-only">Loading artwork...</span>

      <div className="artwork-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div key={index}>
            <div className="skeleton skeleton-image" />
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-text" />
          </div>
        ))}
      </div>
    </div>
  );
}
