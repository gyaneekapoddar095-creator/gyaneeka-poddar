import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'ROAST THEORY',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E7DAC5] via-[#F3EBDD] to-[#DDD0BA] text-[#493326]"
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-8 h-8 mb-3 text-[#174B3B] opacity-75" strokeWidth={1.5} />
        <p className="font-serif-editorial text-lg font-semibold tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function CoffeeBranchIllustration({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 118C42 96 64 70 112 28"
        stroke="#493326"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M52 84C35 76 28 60 36 46C50 52 58 66 52 84Z"
        stroke="#174B3B"
        strokeWidth="1.3"
        fill="#174B3B"
        fillOpacity="0.08"
      />
      <path
        d="M78 58C72 40 80 26 96 24C98 40 90 54 78 58Z"
        stroke="#174B3B"
        strokeWidth="1.3"
        fill="#174B3B"
        fillOpacity="0.08"
      />
      <path
        d="M68 70C86 72 98 84 98 100C82 98 70 86 68 70Z"
        stroke="#174B3B"
        strokeWidth="1.3"
        fill="#174B3B"
        fillOpacity="0.08"
      />
      <circle cx="58" cy="78" r="5.5" fill="#493326" />
      <circle cx="67" cy="64" r="4.5" fill="#174B3B" />
      <circle cx="88" cy="48" r="5" fill="#493326" />
      <path
        d="M86 45C88 47 88 50 86 52"
        stroke="#F3EBDD"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TerracottaCupIllustration({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M44 36C44 28 50 26 50 18"
        stroke="#877564"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M60 34C60 25 66 23 66 15"
        stroke="#877564"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M74 37C74 30 79 27 79 21"
        stroke="#877564"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M32 48H86V68C86 83 74 94 59 94C44 94 32 83 32 68V48Z"
        stroke="#493326"
        strokeWidth="1.4"
        fill="#FAF6EE"
      />
      <path
        d="M86 55H94C99 55 103 59 103 64C103 69 99 73 94 73H86"
        stroke="#493326"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M24 96H96"
        stroke="#174B3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <ellipse cx="59" cy="48" rx="27" ry="4.5" stroke="#493326" strokeWidth="1.2" fill="#493326" fillOpacity="0.14" />
    </svg>
  );
}
