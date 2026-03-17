"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { aboutContent } from "@/lib/restaurant-data";
import { ChefHat, Leaf, Wine, Heart } from "lucide-react";

export function AboutSection() {
  return (
    <section id="apropos" className="py-20 bg-cream">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="bg-burgundy/10 text-burgundy border-0 mb-4">
            Notre Histoire
          </Badge>
          <h2 className="heading-display text-3xl sm:text-4xl font-bold text-foreground">
            Un Bistrot Authentique à Rouen
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4" />
        </div>

        {/* Main Content: Photos Left, Text Right */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Photos à gauche - Grande en haut, 2 petites en bas */}
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col gap-4">
              {/* Grande photo en haut */}
              <div className="relative h-[300px] lg:h-[320px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/interior/bar-bartender.png"
                  alt="Le patron derrière le bar"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Deux petites photos côte à côte en bas - Plat et Dessert */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-[180px] lg:h-[200px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/dishes/grilled-pork-vegetables.png"
                    alt="Grillé de porc aux légumes"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-[180px] lg:h-[200px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/desserts/lava-cake-oozing.png"
                    alt="Coulant au chocolat"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Texte à droite */}
          <div className="w-full lg:w-1/2">
            {aboutContent.story.map((paragraph, index) => (
              <p
                key={index}
                className="text-muted-foreground leading-relaxed mb-4 text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                  <ChefHat className="w-5 h-5 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Cuisine du Marché</h4>
                  <p className="text-sm text-muted-foreground">Produits frais chaque jour</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-5 h-5 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Produits Frais</h4>
                  <p className="text-sm text-muted-foreground">Circuit court privilégié</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                  <Wine className="w-5 h-5 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Cave à Vins</h4>
                  <p className="text-sm text-muted-foreground">Sélection française</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Fait Maison</h4>
                  <p className="text-sm text-muted-foreground">Tout est préparé sur place</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
