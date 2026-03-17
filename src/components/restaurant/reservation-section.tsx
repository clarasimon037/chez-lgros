"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Clock,
  Users,
  User,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { timeSlots, occasions, zonePreferences, restaurantInfo } from "@/lib/restaurant-data";

interface ReservationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  zone: string;
  allergies: string;
  specialRequests: string;
}

const initialFormData: ReservationFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  occasion: "none",
  zone: "any",
  allergies: "",
  specialRequests: "",
};

export function ReservationSection() {
  const [formData, setFormData] = useState<ReservationFormData>(initialFormData);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [confirmationCode, setConfirmationCode] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  const maxDateStr = maxDate.toISOString().split("T")[0];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setConfirmationCode(data.confirmationCode);
        setSubmitStatus("success");
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDayOfWeek = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    return days[date.getDay()];
  };

  const isOpenOnSelectedDate = formData.date ? {
    isOpen: !["samedi", "dimanche"].includes(getDayOfWeek(formData.date)),
    day: getDayOfWeek(formData.date)
  } : null;

  if (submitStatus === "success") {
    return (
      <section id="reservation" className="py-20 lg:py-28 bg-cream">
        <div className="container-restaurant">
          <Card className="max-w-2xl mx-auto text-center border-0 shadow-xl">
            <CardContent className="p-12">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="heading-display text-3xl font-bold text-foreground mb-4">
                Réservation Confirmée !
              </h2>
              <p className="text-muted-foreground mb-6">
                Votre réservation a été enregistrée. Vous recevrez un email de confirmation.
              </p>
              <div className="bg-cream rounded-xl p-6 mb-6">
                <p className="text-sm text-muted-foreground mb-2">Code de confirmation</p>
                <p className="text-3xl font-bold text-burgundy">{confirmationCode}</p>
              </div>
              <div className="text-left bg-white rounded-xl p-6 mb-8">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="font-medium">{new Date(formData.date).toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Heure:</span>
                    <span className="font-medium">{formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Personnes:</span>
                    <span className="font-medium">{formData.guests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nom:</span>
                    <span className="font-medium">{formData.firstName} {formData.lastName}</span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => {
                  setFormData(initialFormData);
                  setStep(1);
                  setSubmitStatus("idle");
                }}
                className="bg-burgundy hover:bg-burgundy-dark text-white rounded-full px-8"
              >
                Nouvelle réservation
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-20 lg:py-28 bg-burgundy">
      <div className="container-restaurant">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-medium text-sm uppercase tracking-widest">
            Réservez votre table
          </span>
          <h2 className="heading-display text-4xl sm:text-5xl font-bold text-white mt-3">
            Réservation
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Réservez votre table en quelques clics. Confirmation immédiate.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    s <= step
                      ? "bg-gold text-burgundy"
                      : "bg-white/10 text-white/50"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 sm:w-20 h-0.5 mx-2 transition-colors ${
                      s < step ? "bg-gold" : "bg-white/20"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <Card className="overflow-hidden border-0 shadow-2xl">
            <CardHeader className="bg-cream py-5">
              <CardTitle className="text-lg text-center">
                {step === 1 && "📅 Date, heure et nombre de convives"}
                {step === 2 && "👤 Vos coordonnées"}
                {step === 3 && "✨ Préférences et confirmation"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 sm:p-8 bg-white">
              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      min={today}
                      max={maxDateStr}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full"
                      required
                    />
                    {isOpenOnSelectedDate && !isOpenOnSelectedDate.isOpen && (
                      <p className="text-destructive text-sm flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        Fermé le {isOpenOnSelectedDate.day}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Heure
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(v) => handleSelectChange("time", v)}
                      disabled={!formData.date}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une heure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lunch-header" disabled className="font-semibold text-burgundy">
                          — Déjeuner —
                        </SelectItem>
                        {timeSlots.lunch.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                        <SelectItem value="dinner-header" disabled className="font-semibold text-burgundy">
                          — Dîner —
                        </SelectItem>
                        {timeSlots.dinner.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests" className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Nombre de personnes
                    </Label>
                    <Select
                      value={formData.guests.toString()}
                      onValueChange={(v) => handleSelectChange("guests", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Nombre de convives" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <SelectItem key={n} value={n.toString()}>
                            {n} {n === 1 ? "personne" : "personnes"}
                          </SelectItem>
                        ))}
                        <SelectItem value="9+">Plus de 8 personnes</SelectItem>
                      </SelectContent>
                    </Select>
                    {formData.guests === "9+" && (
                      <p className="text-muted-foreground text-sm">
                        Pour les groupes de plus de 8 personnes, appelez-nous au{" "}
                        <a href={`tel:${restaurantInfo.contact.phoneFormatted}`} className="text-burgundy hover:underline">
                          {restaurantInfo.contact.phone}
                        </a>
                      </p>
                    )}
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    disabled={!formData.date || !formData.time || !formData.guests || (isOpenOnSelectedDate ? !isOpenOnSelectedDate.isOpen : false)}
                    className="w-full bg-burgundy hover:bg-burgundy-dark text-white rounded-full py-6"
                  >
                    Continuer
                  </Button>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Prénom
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="Votre prénom"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Téléphone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="06 XX XX XX XX"
                      required
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1 rounded-full"
                    >
                      Retour
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                      className="flex-1 bg-burgundy hover:bg-burgundy-dark text-white rounded-full"
                    >
                      Continuer
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Occasion spéciale</Label>
                    <Select
                      value={formData.occasion}
                      onValueChange={(v) => handleSelectChange("occasion", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        {occasions.map((occ) => (
                          <SelectItem key={occ.value} value={occ.value}>
                            {occ.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Préférence de placement</Label>
                    <Select
                      value={formData.zone}
                      onValueChange={(v) => handleSelectChange("zone", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une zone" />
                      </SelectTrigger>
                      <SelectContent>
                        {zonePreferences.map((zone) => (
                          <SelectItem key={zone.value} value={zone.value}>
                            {zone.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="allergies">Allergies ou restrictions</Label>
                    <Textarea
                      id="allergies"
                      name="allergies"
                      value={formData.allergies}
                      onChange={handleInputChange}
                      placeholder="Veuillez nous informer de toute allergie..."
                      rows={2}
                      className="resize-none"
                    />
                  </div>

                  <div className="bg-cream rounded-xl p-4 space-y-2 text-sm">
                    <h4 className="font-semibold">Récapitulatif</h4>
                    <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                      <span>Date:</span>
                      <span className="text-right font-medium text-foreground">
                        {formData.date && new Date(formData.date).toLocaleDateString("fr-FR", {
                          weekday: "short",
                          day: "numeric",
                          month: "long",
                        })}
                      </span>
                      <span>Heure:</span>
                      <span className="text-right font-medium text-foreground">{formData.time}</span>
                      <span>Personnes:</span>
                      <span className="text-right font-medium text-foreground">{formData.guests}</span>
                      <span>Nom:</span>
                      <span className="text-right font-medium text-foreground">{formData.firstName} {formData.lastName}</span>
                    </div>
                  </div>

                  {submitStatus === "error" && (
                    <div className="bg-destructive/10 text-destructive rounded-lg p-4 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5" />
                      <p>Une erreur est survenue. Veuillez réessayer.</p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1 rounded-full"
                    >
                      Retour
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 bg-burgundy hover:bg-burgundy-dark text-white rounded-full"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Réservation...
                        </>
                      ) : (
                        "Confirmer"
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
