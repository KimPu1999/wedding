"use client";
import { useState } from "react";
import Image from "next/image";
export function WeddingImage({
  src,
  alt,
  ratio = "portrait",
  frame = "editorial",
  caption,
}: {
  src?: string;
  alt: string;
  ratio?: "portrait" | "landscape" | "square" | "cinematic";
  frame?: "editorial" | "arch" | "oval" | "circle" | "vintage";
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`wedding-image wedding-image--${ratio} wedding-image--${frame}`}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={1500}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="wedding-image__placeholder" role="img" aria-label={`${alt} placeholder`}>
          <span>✦</span>
          <small>Local image placeholder</small>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
