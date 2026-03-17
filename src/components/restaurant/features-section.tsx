"use client";

import Image from "next/image";
import { UtensilsCrossed, Wine, Sun, Heart } from "lucide-react";

const features = [
  {
    icon: UtensilsCrossed,
    title: "Cuisine du Marché",
    description: "Produits frais sélectionnés chaque matin au marché de Rouen",
  },
  {
    icon: Wine,
    title: "Cave à Vins",
    description: "Grande sélection de vins français pour accompagner vos plats",
  },
  {
    icon: Sun,
    title: "Terrasse Ombragée",
    description: "Patio agréable pour profiter des beaux jours",
  },
  {
    icon: Heart,
    title: "Accueil Chaleureux",
    description: "Une équipe passionnée à votre service",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 bg-cream">
      <div className="container-restaurant">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-burgundy/10 flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-7 w-7 text-burgundy" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
