"use client";

import { Button } from "@/components/ui/button";
import { ChefHat, Wine, Heart, Users, ChevronDown } from "lucide-react";
import { restaurantInfo } from "@/lib/restaurant-data";
import Image from "next/image";

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/exterior/facade-night.png"
          alt="Façade du restaurant Chez l'Gros à Rouen"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
        {/* Restaurant Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in-up">
          Chez l&apos;Gros
        </h1>

        {/* Slogan */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-4 font-light animate-fade-in-up animation-delay-100">
          Les saveurs authentiques de Lyon au cœur de Rouen
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-200">
          Un bistrot convivial où déguster des plats préparés avec des produits frais du marché.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <Button
            asChild
            size="lg"
            className="btn-hover bg-burgundy hover:bg-burgundy-dark text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg"
          >
            <a href={`tel:${restaurantInfo.contact.phoneFormatted}`}>
              Réserver au {restaurantInfo.contact.phone}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#menu")}
            className="btn-hover bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20 font-semibold px-8 py-6 text-lg rounded-full"
          >
            Voir le menu
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 animate-fade-in-up animation-delay-400">
          <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
            <ChefHat className="w-6 h-6 mb-2 text-gold" />
            <span className="text-sm text-white/90">Cuisine du Marché</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
            <Wine className="w-6 h-6 mb-2 text-gold" />
            <span className="text-sm text-white/90">Vins Sélectionnés</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
            <Heart className="w-6 h-6 mb-2 text-gold" />
            <span className="text-sm text-white/90">Fait Maison</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
            <Users className="w-6 h-6 mb-2 text-gold" />
            <span className="text-sm text-white/90">Ambiance Conviviale</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("#apropos")}
          className="text-white/60 hover:text-white/80 transition-colors"
          aria-label="Défiler vers le bas"
        >
          <ChevronDown className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
}
