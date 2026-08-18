"use client";

import { useState, useEffect } from "react";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackType?: "villa" | "offer" | "landscape";
}

// Custom luxury SVG data URIs as foolproof fallbacks if an external URL fails
const FALLBACK_VILLA_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06352A"/>
      <stop offset="50%" stop-color="#0B4D3B"/>
      <stop offset="100%" stop-color="#145E49"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C89B3C"/>
      <stop offset="100%" stop-color="#E5C875"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#g)"/>
  <circle cx="400" cy="320" r="160" fill="#C89B3C" opacity="0.15"/>
  <path d="M220 480 L400 320 L580 480 Z" fill="none" stroke="url(#gold)" stroke-width="4"/>
  <path d="M260 480 L260 600 L540 600 L540 480" fill="none" stroke="url(#gold)" stroke-width="3"/>
  <path d="M360 600 L360 520 L440 520 L440 600" fill="none" stroke="url(#gold)" stroke-width="3"/>
  <circle cx="400" cy="400" r="30" fill="none" stroke="url(#gold)" stroke-width="2"/>
  <text x="400" y="660" font-family="serif" font-size="24" fill="#E8EFE9" text-anchor="middle" letter-spacing="4">TICOTICO LUXURY RESIDENCE</text>
</svg>
`)}`;

const FALLBACK_OFFER_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="og" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B4D3B"/>
      <stop offset="60%" stop-color="#06352A"/>
      <stop offset="100%" stop-color="#04201a"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C89B3C"/>
      <stop offset="100%" stop-color="#F2D785"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#og)"/>
  <circle cx="400" cy="380" r="180" fill="#C89B3C" opacity="0.12"/>
  <polygon points="400,240 435,320 520,325 455,380 475,465 400,420 325,465 345,380 280,325 365,320" fill="url(#gold)" opacity="0.8"/>
  <text x="400" y="560" font-family="serif" font-size="28" fill="#C89B3C" text-anchor="middle" font-weight="bold" letter-spacing="3">EXCLUSIVE PRIVILEGE</text>
  <text x="400" y="610" font-family="sans-serif" font-size="16" fill="#FAF8F3" text-anchor="middle" letter-spacing="2">TICOTICO PRIVATE RETREATS</text>
</svg>
`)}`;

export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackType = "villa",
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(src);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackType === "offer" ? FALLBACK_OFFER_SVG : FALLBACK_VILLA_SVG);
    }
  };

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
