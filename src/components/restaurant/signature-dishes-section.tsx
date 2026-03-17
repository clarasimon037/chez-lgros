"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone } from "lucide-react";
import { signatureDishes, restaurantInfo } from "@/lib/restaurant-data";

export function SignatureDishesSection() {
  return (
    <section className="py-20 bg-burgundy text-white">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium bg-white/20 text-white border-0 mb-4">
            Incontournables
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl font-bold">
            Nos Spécialités Signature
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4" />
        </div>

        {/* Dishes Grid - Uniform Card Heights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureDishes.map((dish, index) => (
            <Card
              key={dish.id}
              className="bg-white/10 backdrop-blur-sm border-0 overflow-hidden group hover:bg-white/20 transition-all duration-300"
            >
              {/* Image - Uniform Height */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-gold font-bold text-xl">
                    {dish.price.toFixed(2)}€
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold mb-2">
                  {dish.name}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="btn-hover bg-gold hover:bg-gold-light text-burgundy-dark font-semibold rounded-full px-8"
          >
            <a href={`tel:${restaurantInfo.contact.phoneFormatted}`}>
              <Phone className="w-4 h-4 mr-2" />
              Réserver au {restaurantInfo.contact.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
