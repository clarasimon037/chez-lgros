"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { restaurantInfo } from "@/lib/restaurant-data";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Accueil", href: "#accueil" },
  { name: "Notre Histoire", href: "#apropos" },
  { name: "Menu", href: "#menu" },
  { name: "Galerie", href: "#galerie" },
  { name: "Avis", href: "#avis" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#accueil");
            }}
            className="flex items-center gap-3 group"
          >
            <h1 className={cn(
              "text-xl font-serif font-bold transition-colors",
              isScrolled ? "text-burgundy" : "text-white"
            )}>
              {restaurantInfo.name}
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-gold",
                  isScrolled ? "text-foreground" : "text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Button
              asChild
              className="bg-burgundy hover:bg-burgundy-dark text-white"
            >
              <a href={`tel:${restaurantInfo.contact.phoneFormatted}`}>
                <Phone className="w-4 h-4 mr-2" />
                {restaurantInfo.contact.phone}
              </a>
            </Button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "hover:bg-white/10",
                  isScrolled ? "text-burgundy" : "text-white"
                )}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] p-0">
              <div className="flex flex-col h-full">
                <div className="bg-burgundy text-white p-6">
                  <span className="heading-display text-2xl font-bold">
                    {restaurantInfo.name}
                  </span>
                </div>
                <nav className="flex-1 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="flex items-center px-6 py-4 text-foreground hover:bg-cream hover:text-burgundy transition-colors border-b border-border/50"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
                <div className="p-6 bg-cream">
                  <Button
                    asChild
                    className="w-full bg-burgundy hover:bg-burgundy-dark text-white rounded-full"
                  >
                    <a href={`tel:${restaurantInfo.contact.phoneFormatted}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Appeler
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
