import { useEffect, useRef, type PropsWithChildren, type PointerEvent } from 'react';
import './TiltCard.css';

type TiltCardProps = PropsWithChildren<{
  className?: string;
  surfaceClassName?: string;
  maxTilt?: number;
}>;

export function TiltCard({
  children,
  className = '',
  surfaceClassName = '',
  maxTilt = 5,
}: TiltCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);
  const frameRef = useRef<number | null>(null);

  const reset = () => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    surfaceRef.current?.style.removeProperty('--tilt-x');
    surfaceRef.current?.style.removeProperty('--tilt-y');
    surfaceRef.current?.style.removeProperty('--light-x');
    surfaceRef.current?.style.removeProperty('--light-y');
  };

  useEffect(() => {
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    const syncPreference = () => {
      enabledRef.current = media.matches;
      if (!media.matches) reset();
    };
    syncPreference();
    media.addEventListener('change', syncPreference);

    return () => {
      media.removeEventListener('change', syncPreference);
      reset();
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabledRef.current || event.pointerType === 'touch') return;
    const container = containerRef.current;
    if (!container) return;

    // Measure the stationary container so tilting never shifts the pointer's origin.
    const bounds = container.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const surface = surfaceRef.current;
      if (surface) {
        surface.style.setProperty('--tilt-x', `${(0.5 - y) * maxTilt * 2}deg`);
        surface.style.setProperty('--tilt-y', `${(x - 0.5) * maxTilt * 2}deg`);
        surface.style.setProperty('--light-x', `${x * 100}%`);
        surface.style.setProperty('--light-y', `${y * 100}%`);
      }
      frameRef.current = null;
    });
  };

  return (
    <div
      ref={containerRef}
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
    >
      <div ref={surfaceRef} className={`tilt-card__surface ${surfaceClassName}`}>
        {children}
      </div>
    </div>
  );
}
