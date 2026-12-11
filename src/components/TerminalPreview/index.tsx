import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

interface TerminalPreviewProps {
  title: string;
  description: string;
  Preview: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function TerminalPreview({
  title,
  description,
  Preview,
}: TerminalPreviewProps): JSX.Element {
  const figure = useRef<HTMLElement>(null);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    if (
      !figure.current ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    // Play each example once when it enters the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayCount((count) => count + 1);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={styles.figure} ref={figure}>
      <div className={`${styles.terminal} ${playCount > 0 ? styles.animated : ''}`}>
        <Preview key={playCount} role="img" aria-label={description} />
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.replay}
          onClick={() => setPlayCount((count) => count + 1)}
          aria-label={`Replay ${title} demo`}
        >
          Replay
        </button>
      </div>
    </figure>
  );
}
