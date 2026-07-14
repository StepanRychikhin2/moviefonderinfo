import { useCallback, useEffect, useRef } from 'react';

export const useInfiniteScroll = ({ loading, hasMore, onLoadMore }) => {
  const loaderRef = useRef(null);
  const observerRef = useRef(null);

  const handleObserver = useCallback(
    (entries) => {
      const entry = entries[0];
      if (entry?.isIntersecting && !loading && hasMore) {
        onLoadMore();
      }
    },
    [loading, hasMore, onLoadMore]
  );

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    observerRef.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '200px',
      threshold: 0.1,
    });

    observerRef.current.observe(loader);

    return () => {
      if (observerRef.current && loader) {
        observerRef.current.unobserve(loader);
      }
    };
  }, [handleObserver]);

  return loaderRef;
};
