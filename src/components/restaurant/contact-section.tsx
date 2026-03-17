"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Clock, ParkingCircle, Accessibility } from "lucide-react";
import { restaurantInfo } from "@/lib/restaurant-data";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium bg-burgundy/10 text-burgundy border-0 mb-4">
            Nous Trouver
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl font-bold text-foreground">
            Contact & Horaires
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Horaires - Plus visible */}
          <Card className="border-0 shadow-lg bg-white lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="h-5 w-5 text-burgundy" />
                <h3 className="font-semibold text-lg">Horaires</h3>
              </div>
              <div className="space-y-3">
                {restaurantInfo.hours.map((schedule) => (
                  <div
                    key={schedule.day}
                    className={`flex items-center justify-between py-2 ${
                      schedule.isOpen ? "border-b border-border/50" : ""
                    }`}
                  >
                    <span className={`font-medium ${schedule.isOpen ? "text-foreground" : "text-muted-foreground"}`}>
                      {schedule.day}
                    </span>
                    {schedule.isOpen ? (
                      <div className="text-right">
                        <span className="text-burgundy font-medium block">{schedule.lunch}</span>
                        <span className="text-muted-foreground text-sm">{schedule.dinner}</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Fermé</span>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border/50">
                * Réservation recommandée
              </p>
            </CardContent>
          </Card>

          {/* Map - Plus grand */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-lg border-0 h-full">
              <div className="relative h-full min-h-[400px]">
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
                    restaurantInfo.contact.address
                  )}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Carte du restaurant Chez l'Gros"
                  className="absolute inset-0"
                />
              </div>
            </Card>
          </div>
        </div>

        {/* Contact Cards - En bas, plus clean */}
        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          {/* Téléphone - Mise en avant */}
          <a
            href={`tel:${restaurantInfo.contact.phoneFormatted}`}
            className="flex items-center gap-4 p-5 bg-burgundy rounded-xl hover:bg-burgundy/90 transition-colors group text-white"
          >
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-medium text-white/80 text-sm">Réservations</p>
              <p className="text-white font-bold text-lg">{restaurantInfo.contact.phone}</p>
            </div>
          </a>

          {/* Adresse */}
          <a
            href={restaurantInfo.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 bg-white rounded-xl hover:bg-white/80 transition-colors group shadow-md"
          >
            <div className="w-14 h-14 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="h-6 w-6 text-burgundy" />
            </div>
            <div>
              <p className="font-medium text-muted-foreground text-sm">Adresse</p>
              <p className="text-foreground font-semibold">{restaurantInfo.contact.address}</p>
            </div>
          </a>
        </div>

        {/* Accessibility & Parking */}
        <div className="flex flex-wrap gap-6 justify-center mt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
            <ParkingCircle className="h-4 w-4 text-burgundy" />
            <span>Parking à proximité</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
            <Accessibility className="h-4 w-4 text-burgundy" />
            <span>Accessible PMR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
