"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ProductGalleryProps = {
  categoryTitle: string;
  images: readonly string[];
};

const ProductGallery = ({ categoryTitle, images }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (selectedImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      triggerRef.current?.focus();
    };
  }, [selectedImage]);

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <figure
            key={image}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <button
              type="button"
              aria-label={`View ${categoryTitle} product ${index + 1} image`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelectedImage(index);
              }}
              className="block w-full cursor-zoom-in"
            >
              <span className="relative block h-56 w-full sm:h-64">
                <Image
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  src={image}
                  alt={`${categoryTitle} product ${index + 1}`}
                  className="object-cover p-1 rounded-xl"
                />
              </span>
            </button>
          </figure>
        ))}
      </div>

      {selectedImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${categoryTitle} product image ${selectedImage + 1}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-white/25"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
          <div
            className="relative h-full max-h-[85vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              fill
              sizes="100vw"
              src={images[selectedImage]}
              alt={`${categoryTitle} product ${selectedImage + 1}`}
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProductGallery;
