"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { restaurantInfo } from "@/lib/restaurant-data";

export function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToReservation = () => {
    const element = document.querySelector("#reservation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-background via-background to-transparent md:hidden">
      <div className="flex gap-3">
        <Button
          asChild
          className="flex-1 bg-burgundy hover:bg-burgundy-dark text-white rounded-full shadow-lg"
        >
          <a href={`tel:${restaurantInfo.contact.phoneFormatted}`}>
            <Phone className="mr-2 h-4 w-4" />
            Appeler
          </a>
        </Button>
        <Button
          onClick={scrollToReservation}
          className="flex-1 bg-gold hover:bg-gold-light text-burgundy-dark rounded-full shadow-lg"
        >
          <Calendar className="mr-2 h-4 w-4" />
          Réserver
        </Button>
      </div>
    </div>
  );
}
