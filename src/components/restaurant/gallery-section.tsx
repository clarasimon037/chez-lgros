"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { galleryImages, type GalleryCategory } from "@/lib/restaurant-data";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const categoryLabels: Record<GalleryCategory, string> = {
  all: "Tout",
  plats: "Plats",
  desserts: "Desserts",
  interieur: "Intérieur",
  exterieur: "Extérieur",
};

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "Escape") closeLightbox();
  };

  return (
    <section id="galerie" className="py-20 bg-cream">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium bg-burgundy/10 text-burgundy border-0 mb-4">
            En Images
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl font-bold text-foreground">
            Galerie
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Découvrez l&apos;ambiance de notre restaurant et nos créations culinaires.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(Object.keys(categoryLabels) as GalleryCategory[]).map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full text-sm ${
                activeCategory === category
                  ? "bg-burgundy text-white hover:bg-burgundy-dark"
                  : "border border-burgundy/30 text-burgundy hover:bg-burgundy/10 bg-transparent"
              }`}
            >
              {categoryLabels[category]}
            </Button>
          ))}
        </div>

        {/* Grid - Uniform Square Images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => openLightbox(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/50 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                  Voir
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={lightboxIndex !== null} onOpenChange={() => closeLightbox()}>
          <DialogContent
            className="max-w-5xl w-full p-0 bg-black/95 border-none"
            onKeyDown={handleKeyDown}
          >
            {lightboxIndex !== null && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full"
                >
                  <X className="h-6 w-6" />
                </Button>

                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={filteredImages[lightboxIndex].src}
                    alt={filteredImages[lightboxIndex].alt}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-sm">
                    {filteredImages[lightboxIndex].alt}
                  </p>
                  <p className="text-white/60 text-xs mt-1">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full h-12 w-12"
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full h-12 w-12"
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
