import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

//================================================
const toSrc = (url, BASE_URL) => (url?.startsWith("http") ? url : `${BASE_URL}${url}`);

/**
 * 
 * @param {*} param0 
 * @returns 
 */
export default function GalleryCarouselSimple({ images = [], BASE_URL = "" }) {

  //================================================
  if (!images?.length) return null;

  //================================================
  return (
    <div className="relative w-full my-6">
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((img) => {
            const src = toSrc(img.image, BASE_URL);
            const alt = img.alt_text || img.caption || "Blog image";
            return (
              <CarouselItem key={img.id ?? src} className="w-full">
                <div className="rounded-lg overflow-hidden w-full">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {/* Navigation buttons */}
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </div>
  );
}
