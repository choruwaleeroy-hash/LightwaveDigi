import { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

type Dir = 'up' | 'left' | 'right' | 'scale';

const transforms: Record<Dir, string> = {
  up: 'translate3d(0,36px,0)',
  left: 'translate3d(36px,0,0)',
  right: 'translate3d(-36px,0,0)',
  scale: 'scale(0.94)',
};

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  direction?: Dir;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal(0.12);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : transforms[direction],
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

export function RevealStagger({
  children,
  className = '',
  stagger = 0.07,
}: {
  children: ReactNode[];
  className?: string;
  stagger?: number;
}) {
  const { ref, visible } = useReveal(0.08);

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => (
        <div
          key={i}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translate3d(0,30px,0)',
            transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * stagger}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * stagger}s`,
            willChange: 'opacity, transform',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
