import { useEffect, useRef, useState } from "react";

type RevealOptions = {
  threshold?: number;
  delay?: number;
  triggerOnMount?: boolean;
};

export function useReveal(options: RevealOptions = {}) {
  const { threshold = 0.15, delay = 0, triggerOnMount = false } = options;
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(triggerOnMount);

  useEffect(() => {
    if (triggerOnMount) {
      const timer = window.setTimeout(() => setVisible(true), delay);
      return () => window.clearTimeout(timer);
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        const timer = window.setTimeout(() => setVisible(true), delay);
        observer.disconnect();

        return () => window.clearTimeout(timer);
      },
      { threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay, threshold, triggerOnMount]);

  return { ref, visible };
}
