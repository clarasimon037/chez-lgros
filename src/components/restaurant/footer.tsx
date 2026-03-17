"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { restaurantInfo } from "@/lib/restaurant-data";

const footerLinks = [
  { name: "Accueil", href: "#accueil" },
  { name: "Menu", href: "#menu" },
  { name: "Galerie", href: "#galerie" },
  { name: "Avis", href: "#avis" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-burgundy text-white">
      <div className="container-restaurant py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="#accueil" className="inline-block">
              <span className="heading-display text-3xl font-bold text-gold">
                {restaurantInfo.name}
              </span>
            </Link>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Un bistrot convivial où déguster des plats préparés avec des produits frais du marché.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold/80 flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  {restaurantInfo.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold/80 flex-shrink-0" />
                <a
                  href={`tel:${restaurantInfo.contact.phoneFormatted}`}
                  className="text-white/60 hover:text-gold transition-colors text-sm"
                >
                  {restaurantInfo.contact.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Horaires</h3>
            <ul className="space-y-2">
              {restaurantInfo.hours.map((schedule) => (
                <li
                  key={schedule.day}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-white/60">{schedule.day}</span>
                  <span
                    className={
                      schedule.isOpen ? "text-gold" : "text-white/40"
                    }
                  >
                    {schedule.isOpen ? (
                      <span className="text-right">
                        <span className="block">{schedule.lunch}</span>
                        <span className="block text-white/60">{schedule.dinner}</span>
                      </span>
                    ) : (
                      "Fermé"
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-restaurant py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} {restaurantInfo.name}. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-white/40 hover:text-gold transition-colors text-sm">
                Mentions légales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
