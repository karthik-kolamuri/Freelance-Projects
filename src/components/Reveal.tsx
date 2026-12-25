import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'up'
  | 'left'
  | 'right'
  | 'flip-up'
  | 'spring'
  | 'curtain'
  | 'blur'
  | 'skew'
  | 'zoom';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getHiddenClasses = (): string => {
    switch (variant) {
      case 'left':
        return 'opacity-0 -translate-x-10';
      case 'right':
        return 'opacity-0 translate-x-10';
      case 'flip-up':
        return 'opacity-0 [transform:perspective(900px)_rotateX(14deg)_translateY(24px)]';
      case 'spring':
        return 'opacity-0 scale-90 translate-y-8';
      case 'curtain':
        return 'opacity-0 translate-y-6 scale-98';
      case 'blur':
        return 'opacity-0 blur-sm scale-95 translate-y-4';
      case 'skew':
        return 'opacity-0 translate-y-8 skew-y-2';
      case 'zoom':
        return 'opacity-0 scale-95';
      case 'up':
      default:
        return 'opacity-0 translate-y-8';
    }
  };

  const getVisibleClasses = (): string => {
    switch (variant) {
      case 'flip-up':
        return 'opacity-100 [transform:perspective(900px)_rotateX(0deg)_translateY(0)]';
      case 'blur':
        return 'opacity-100 blur-0 scale-100 translate-y-0';
      case 'skew':
        return 'opacity-100 translate-y-0 skew-y-0';
      default:
        return 'opacity-100 translate-y-0 translate-x-0 scale-100';
    }
  };

  const easing =
    variant === 'spring'
      ? 'ease-[cubic-bezier(0.34,1.56,0.64,1)]'
      : 'ease-[cubic-bezier(0.16,1,0.3,1)]';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ${easing} will-change-transform ${
        visible ? getVisibleClasses() : getHiddenClasses()
      } ${className}`}
    >
      {children}
    </div>
  );
};
