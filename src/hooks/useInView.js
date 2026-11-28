import { useEffect, useRef, useState } from 'react';

/** Becomes true once the element enters the viewport (and stays true unless `once` is false). */
const useInView = ({ rootMargin = '0px 0px -10% 0px', threshold = 0.12, once = true } = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    // Tells the inline script in index.html that reveal animations are live, so it keeps them hidden.
    window.__appReady = true;
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold, once]);

  return [ref, inView];
};

export default useInView;
