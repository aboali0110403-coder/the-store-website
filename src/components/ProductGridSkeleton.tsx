import React from 'react';

type ProductGridSkeletonProps = {
  isAr?: boolean;
  count?: number;
};

/**
 * Placeholder cards shown in the shop grid while the catalog loads.
 * It reuses the admin loading state's grey (#d9d1c5) and the shared
 * `admin-pulse` animation from index.css, so both screens read the same.
 */
export default function ProductGridSkeleton({ isAr = false, count = 6 }: ProductGridSkeletonProps) {
  return (
    <div className="product-skeleton-state" role="status" aria-live="polite">
      <span className="sr-only">{isAr ? 'جارٍ تحميل الكتالوج…' : 'Loading the catalog...'}</span>
      <div className="product-grid" aria-hidden="true">
        {Array.from({ length: count }).map((_, index) => (
          <article key={index} className="product-card product-skeleton-card">
            <div className="product-image-wrap product-skeleton-image" />
            <div className="product-skeleton-copy">
              <span className="product-skeleton-line" />
              <span className="product-skeleton-line short" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
