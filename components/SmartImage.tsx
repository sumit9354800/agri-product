"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image with a branded fallback. If a placeholder URL ever fails
 * (offline, removed photo), visitors see a calm mist panel, not a broken icon.
 */
export default function SmartImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-mist to-mist-dark text-navy/50",
          props.fill ? "absolute inset-0" : "",
          className,
        )}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19c6 0 13-5 13-14C9 5 5 10 5 19Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5 19 13 11" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
