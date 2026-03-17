"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { menuCategories, menuItems, type MenuCategory } from "@/lib/restaurant-data";
import { Star, ChefHat, Phone, UtensilsCrossed } from "lucide-react";
import { restaurantInfo } from "@/lib/restaurant-data";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("entrees");

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium bg-gold/20 text-burgundy border-0 mb-4">
            Notre Carte
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl font-bold text-foreground">
            Nos Spécialités
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des plats faits maison avec des produits frais du marché, préparés dans le respect des traditions.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {menuCategories.slice(0, 4).map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-6 py-2 transition-all ${
                activeCategory === category.id
                  ? "bg-burgundy text-white hover:bg-burgundy-dark"
                  : "border border-burgundy/30 text-burgundy hover:bg-burgundy/10 bg-transparent"
              }`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Menu Grid - Uniform Card Heights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems
            .filter((item) => item.category === activeCategory)
            .map((item, index) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="h-full overflow-hidden border-0 shadow-lg bg-card hover:shadow-xl transition-shadow group">
                  {/* Image - Fixed Height */}
                  <div className="relative h-48 overflow-hidden">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-cream to-gold/20 flex items-center justify-center">
                        <UtensilsCrossed className="w-12 h-12 text-burgundy/20" />
                      </div>
                    )}
                    {/* Badges */}
                    {item.badges && item.badges.length > 0 && (
                      <div className="absolute top-3 right-3 flex gap-2">
                        {item.badges.map((badge) => (
                          <Badge
                            key={badge}
                            className={`text-xs ${
                              badge === "chef"
                                ? "bg-gold text-burgundy-dark"
                                : badge === "popular"
                                ? "bg-gold text-burgundy-dark"
                                : ""
                            }`}
                          >
                            {badge === "chef" && <ChefHat className="w-3 h-3 mr-1" />}
                            {badge === "popular" && <Star className="w-3 h-3 mr-1" />}
                            {badge === "popular" ? "Populaire" : badge === "chef" ? "Chef" : badge}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <span className="text-lg font-bold text-burgundy">
                        {item.price.toFixed(2)}€
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Menu du jour disponible — Demandez nos suggestions du jour !
          </p>
          <Button
            asChild
            className="btn-hover bg-burgundy hover:bg-burgundy-dark text-white rounded-full px-8"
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
