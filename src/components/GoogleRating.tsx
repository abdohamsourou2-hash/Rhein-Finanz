import React, { useId } from 'react';

interface GoogleRatingProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Reine Darstellung der Google-Bewertung (4,9 von 5).
 * Bewusst ohne Angabe der Bewertungsanzahl und ohne Link/Klick-Funktion.
 */
export const GoogleRating: React.FC<GoogleRatingProps> = ({
  theme = 'dark',
  size = 'sm',
  className = '',
}) => {
  const partialGradId = useId();
  const starSize = size === 'md' ? 18 : 16;
  const logoSize = size === 'md' ? 18 : 16;
  const textClass =
    theme === 'dark'
      ? 'text-white font-semibold'
      : 'text-[#1E2229] font-semibold';
  const emptyStarFill = theme === 'dark' ? '#4B5563' : '#E5E7EB';

  return (
    <span
      className={`inline-flex items-center gap-2 select-none ${className}`}
      aria-label="Google-Bewertung 4,9 von 5 Sternen"
    >
      {/* Google G Logo */}
      <svg
        width={logoSize}
        height={logoSize}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.4v3.09A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.4 14.32a7.21 7.21 0 0 1 0-4.64V6.59H1.4a12 12 0 0 0 0 10.82l4-3.09Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.4 6.59l4 3.09A7.16 7.16 0 0 1 12 4.77Z"
        />
      </svg>

      {/* 4 volle gelbe Google-Sterne + 1 fast voller Stern (passend zu 4,9 von 5) */}
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3].map((idx) => (
          <svg
            key={idx}
            width={starSize}
            height={starSize}
            viewBox="0 0 24 24"
            className="shrink-0"
          >
            <path
              fill="#FBBC05"
              d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"
            />
          </svg>
        ))}
        <svg
          width={starSize}
          height={starSize}
          viewBox="0 0 24 24"
          className="shrink-0"
        >
          <defs>
            <linearGradient id={partialGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="88%" stopColor="#FBBC05" />
              <stop offset="88%" stopColor={emptyStarFill} />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${partialGradId})`}
            d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"
          />
        </svg>
      </span>

      <span className={`${size === 'md' ? 'text-base' : 'text-sm'} leading-none ${textClass}`}>
        4,9 von 5
      </span>
    </span>
  );
};
