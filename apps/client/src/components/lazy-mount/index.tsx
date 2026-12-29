import { memo, useEffect, useRef, useState } from 'react';

type TLazyMountProps = {
  children: React.ReactNode;
  placeholder: React.ReactNode;
  rootMargin?: string;
};

const getScrollParent = (element: HTMLElement) => {
  let parent = element.parentElement;

  while (parent) {
    const { overflowY } = getComputedStyle(parent);

    if (overflowY === 'auto' || overflowY === 'scroll') return parent;

    parent = parent.parentElement;
  }

  return null;
};

const LazyMount = memo(
  ({ children, placeholder, rootMargin = '1500px' }: TLazyMountProps) => {
    const placeholderRef = useRef<HTMLDivElement>(null);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      const placeholder = placeholderRef.current;

      if (!placeholder) return;

      // with the viewport as root, an inner scroll container clips the target and the
      // margin never applies, so the nearest scroll container has to be the root
      const root = getScrollParent(placeholder);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsMounted(true);
            observer.disconnect();
          }
        },
        { root, rootMargin }
      );

      observer.observe(placeholder);

      return () => {
        observer.disconnect();
      };
    }, [rootMargin]);

    if (isMounted) {
      return <>{children}</>;
    }

    return <div ref={placeholderRef}>{placeholder}</div>;
  }
);

export { LazyMount };
