import type { ReactNode } from "react";
import Image from "next/image";
import "./ProductBrowserFrame.css";

interface ProductBrowserFrameProps {
  title: string;
  children?: ReactNode;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  priority?: boolean;
}

export function ProductBrowserFrame({
  title,
  children,
  className,
  imageSrc,
  imageAlt,
  imageWidth = 3024,
  imageHeight = 1914,
  priority,
}: ProductBrowserFrameProps) {
  return (
    <div className={`pl-browser${className ? ` ${className}` : ""}`}>
      <div className="pl-browser__chrome" aria-hidden="true">
        <div className="pl-browser__dots">
          <span className="pl-browser__dot pl-browser__dot--red" />
          <span className="pl-browser__dot pl-browser__dot--amber" />
          <span className="pl-browser__dot pl-browser__dot--green" />
        </div>
        <span className="pl-browser__title">{title}</span>
        <div className="pl-browser__chrome-spacer" />
      </div>
      <div className="pl-browser__viewport">
        {imageSrc ? (
          <div
            className="pl-browser__media"
            style={{ aspectRatio: `${imageWidth} / ${imageHeight}` }}
          >
            <Image
              src={imageSrc}
              alt={imageAlt ?? title}
              width={imageWidth}
              height={imageHeight}
              priority={priority}
              className="pl-browser__img"
              sizes="(max-width: 768px) 100vw, (max-width: 1180px) 50vw, 560px"
            />
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
