// Restaurant Data - Single Source of Truth
// All information about Chez l'Gros

export const restaurantInfo = {
  name: "Chez l'Gros",
  slogan: "Cuisine du marché, esprit bistrot",
  description: "Bistrot convivial proposant une cuisine du marché d'influence lyonnaise dans un cadre soigné avec terrasse ombragée.",
  
  contact: {
    address: "42 Rue Vicomté, 76000 Rouen",
    street: "42 Rue Vicomté",
    city: "Rouen",
    postalCode: "76000",
    phone: "02 32 83 57 23",
    phoneFormatted: "+33232835723",
  },
  
  location: {
    latitude: 49.4431,
    longitude: 1.0993,
    googleMapsUrl: "https://www.google.com/maps/place/Un+Grain+de.../@49.4440145,1.0879029,14z/data=!4m18!1m9!3m8!1s0x47e0de762c37d9af:0x8129176926226db9!2s42+Rue+de+la+Vicomte,+76000+Rouen!3b1!8m2!3d49.4410462!4d1.0887553!10e5!16s%2Fg%2F11rp392wn3!3m7!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!8m2!3d49.4440127!4d1.0879045!9m1!1b1!16s%2Fg%2F1tglglw0?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D",
  },
  
  social: {
    googleMaps: "https://g.page/chez-lgros",
    tripAdvisor: "https://tripadvisor.com/Restaurant_Review-chez-lgros",
    facebook: "https://facebook.com/chezlgros",
    instagram: "https://instagram.com/chezlgros",
  },
  
  hours: [
    { day: "Lundi", lunch: "12:00 - 14:00", dinner: "19:30 - 21:00", isOpen: true },
    { day: "Mardi", lunch: "12:00 - 14:00", dinner: "19:30 - 21:00", isOpen: true },
    { day: "Mercredi", lunch: "12:00 - 14:00", dinner: "19:30 - 21:00", isOpen: true },
    { day: "Jeudi", lunch: "12:00 - 14:00", dinner: "19:30 - 21:00", isOpen: true },
    { day: "Vendredi", lunch: "12:00 - 14:00", dinner: "19:30 - 21:00", isOpen: true },
    { day: "Samedi", lunch: "Fermé", dinner: "Fermé", isOpen: false },
    { day: "Dimanche", lunch: "Fermé", dinner: "Fermé", isOpen: false },
  ],
  
  features: [
    { icon: "utensils", title: "Cuisine du marché", description: "Produits frais de saison sélectionnés chaque jour" },
    { icon: "wine", title: "Grand choix de vins", description: "Cave à vins soignée avec des références françaises" },
    { icon: "sun", title: "Terrasse ombragée", description: "Patio agréable pour les beaux jours" },
    { icon: "heart", title: "Accueil chaleureux", description: "Service attentionné et ambiance conviviale" },
  ],
  
  services: [
    "Repas sur place",
    "Terrasse",
    "Bar",
    "Réservations",
    "Titres restaurant acceptés",
    "Parking à proximité",
  ],
  
  priceRange: {
    min: 25,
    max: 70,
    average: 45,
    menu: 25,
  },
  
  capacity: {
    indoor: 40,
    terrace: 20,
    total: 60,
  },
};

// Menu data
export const menuCategories = [
  { id: "entrees", name: "Entrées", icon: "🥗" },
  { id: "plats", name: "Plats", icon: "🍽️" },
  { id: "desserts", name: "Desserts", icon: "🍰" },
  { id: "boissons", name: "Boissons", icon: "🍷" },
] as const;

export type MenuCategory = typeof menuCategories[number]["id"];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
  badges?: ("popular" | "chef")[];
}

export const menuItems: MenuItem[] = [
  // Entrées
  {
    id: "huitres",
    name: "Huîtres Fraîches",
    description: "Huîtres du jour, servi avec pain beurre et citron",
    price: 7,
    category: "entrees",
    badges: ["chef"],
  },
  {
    id: "foie-gras",
    name: "Foie Gras Maison",
    description: "Terrine de foie gras, toast et confiture de figues",
    price: 7,
    category: "entrees",
    badges: ["chef"],
  },
  {
    id: "saucisson-chaud",
    name: "Saucisson Chaud de Lyon",
    description: "Saucisson brioché chaud, pommes à l'huile et cornichons",
    price: 7,
    category: "entrees",
    image: "/images/dishes/charcuterie-board.png",
    badges: ["popular"],
  },
  
  // Plats
  {
    id: "entrecote-moelle",
    name: "Entrecôte à la Moelle",
    description: "Entrecôte de bœuf grillée, sauce moelle maison et frites fraîches",
    price: 16,
    category: "plats",
    image: "/images/dishes/entrecote-marbled-meat.png",
    badges: ["popular", "chef"],
  },
  {
    id: "lotte-pleurottes",
    name: "Lotte aux Pleurottes",
    description: "Filet de lotte poêlé, champignons pleurottes et sauce onctueuse",
    price: 17,
    category: "plats",
    image: "/images/dishes/lotte-pleurottes.png",
    badges: ["chef"],
  },
  {
    id: "tartare-maison",
    name: "Tartare Maison",
    description: "Tartare de bœuf préparé à la commande, accompagné de frites maison",
    price: 16,
    category: "plats",
    image: "/images/dishes/tartare-frites.png",
    badges: ["popular"],
  },
  {
    id: "onglet-boeuf",
    name: "Onglet de Bœuf Poêlé",
    description: "Onglet de bœuf saignant, échalotes confites et purée maison",
    price: 16,
    category: "plats",
    image: "/images/dishes/roasted-meat-potatoes.png",
  },
  {
    id: "travers-porc",
    name: "Travers de Porc Confit",
    description: "Travers de porc confit, sauce BBQ et légumes de saison",
    price: 16,
    category: "plats",
    image: "/images/dishes/pork-chop-creamy-sauce.png",
    badges: ["popular"],
  },
  
  // Desserts
  {
    id: "tiramisu",
    name: "Tiramisu",
    description: "Tiramisu traditionnel café, crème mascarpone onctueuse",
    price: 6.5,
    category: "desserts",
    image: "/images/desserts/tiramisu.png",
    badges: ["popular"],
  },
  {
    id: "riz-au-lait",
    name: "Riz au Lait Grand-Mère",
    description: "Riz au lait crémeux, caramel beurre salé et cannelle",
    price: 6.5,
    category: "desserts",
    badges: ["chef"],
  },
  {
    id: "mousse-chocolat",
    name: "Mousse au Chocolat Praliné",
    description: "Mousse chocolat noir, éclats de pralin et chantilly",
    price: 6.5,
    category: "desserts",
    image: "/images/desserts/chocolate-lava-cake.png",
    badges: ["popular"],
  },
  
  // Boissons
  {
    id: "bouteille-eau",
    name: "Bouteille d'Eau",
    description: "Eau minérale 75cl",
    price: 3.5,
    category: "boissons",
  },
  {
    id: "demi-eau",
    name: "Demi-Bouteille d'Eau",
    description: "Eau minérale 37.5cl",
    price: 2.5,
    category: "boissons",
  },
  {
    id: "cafe",
    name: "Café",
    description: "Espresso ou allongé",
    price: 1.8,
    category: "boissons",
  },
];

// Menu du jour
export const menuDuJour = {
  name: "Menu du Jour",
  description: "Entrée, Plat et Dessert du jour",
  price: 25,
  includes: ["Entrée au choix", "Plat du jour", "Dessert au choix"],
  note: "Selon l'inspiration du chef et les arrivages du marché",
};

// Signature dishes for homepage
export const signatureDishes = [
  {
    id: "entrecote-moelle",
    name: "Entrecôte à la Moelle",
    description: "Entrecôte de bœuf grillée, sauce moelle maison et frites fraîches",
    price: 16,
    image: "/images/dishes/entrecote-marbled-meat.png",
  },
  {
    id: "saucisson-chaud",
    name: "Saucisson Chaud de Lyon",
    description: "Saucisson brioché chaud, pommes à l'huile et cornichons",
    price: 7,
    image: "/images/dishes/charcuterie-board.png",
  },
  {
    id: "lotte-pleurottes",
    name: "Lotte aux Pleurottes",
    description: "Filet de lotte poêlé, champignons pleurottes et sauce onctueuse",
    price: 17,
    image: "/images/dishes/lotte-pleurottes.png",
  },
  {
    id: "tiramisu",
    name: "Tiramisu Maison",
    description: "Tiramisu traditionnel café, crème mascarpone onctueuse",
    price: 6.5,
    image: "/images/desserts/tiramisu.png",
  },
];

// Testimonials/Reviews
export const testimonials = [
  {
    id: 1,
    name: "Pierrot V.",
    location: "Rouen",
    rating: 5,
    date: "Décembre 2024",
    text: "Très bon restaurant ! Les viandes sont délicieuses, je recommande vivement. Accueil impeccable et service au top.",
    source: "Google",
  },
  {
    id: 2,
    name: "Sylvain L.",
    location: "Local Guide",
    rating: 5,
    date: "Février 2025",
    text: "C'est à mon avis l'un des meilleurs restaurants du centre-ville. Ambiance bistrot, cuisine d'influence lyonnaise. Très bon accueil !",
    source: "Google",
  },
  {
    id: 3,
    name: "Olivier G.",
    location: "Local Guide",
    rating: 5,
    date: "Janvier 2025",
    text: "Parfait ! Une adresse à ne pas contourner. Des plats exquis, fraîcheur indiscutable. Une ambiance bistrot bien sympathique.",
    source: "Google",
  },
  {
    id: 4,
    name: "Angie A.",
    location: "Rouen",
    rating: 5,
    date: "Février 2025",
    text: "Un patron et une serveuse chaleureux et sympathiques, une cuisine avec de bons produits très savoureuse. Une très bonne expérience !",
    source: "Google",
  },
];

// Rating summary
export const ratingSummary = {
  average: 4.8,
  total: 127,
};

// Gallery images with categories
export const galleryImages = [
  { id: 1, src: "/images/dishes/entrecote-marbled-meat.png", alt: "Entrecôte à la moelle", category: "plats" },
  { id: 2, src: "/images/dishes/pork-chop-creamy-sauce.png", alt: "Travers de porc", category: "plats" },
  { id: 3, src: "/images/dishes/salmon-sesame.png", alt: "Poisson au sésame", category: "plats" },
  { id: 4, src: "/images/dishes/grilled-pork-vegetables.png", alt: "Grillé de porc", category: "plats" },
  { id: 5, src: "/images/dishes/charcuterie-board.png", alt: "Planche de charcuterie", category: "plats" },
  { id: 6, src: "/images/dishes/lotte-pleurottes.png", alt: "Lotte aux pleurottes", category: "plats" },
  { id: 7, src: "/images/dishes/tartare-frites.png", alt: "Tartare de bœuf", category: "plats" },
  { id: 8, src: "/images/dishes/roasted-meat-potatoes.png", alt: "Viande rôtie", category: "plats" },
  { id: 9, src: "/images/desserts/tiramisu.png", alt: "Tiramisu maison", category: "desserts" },
  { id: 10, src: "/images/desserts/chocolate-lava-cake.png", alt: "Fondant au chocolat", category: "desserts" },
  { id: 11, src: "/images/desserts/cheesecake-strawberry.png", alt: "Cheesecake fraises", category: "desserts" },
  { id: 12, src: "/images/desserts/chocolate-strawberry-cake.png", alt: "Gâteau chocolat", category: "desserts" },
  { id: 13, src: "/images/interior/restaurant-tables-patio.png", alt: "Salle du restaurant", category: "interieur" },
  { id: 14, src: "/images/interior/bar-counter.png", alt: "Comptoir du bar", category: "interieur" },
  { id: 15, src: "/images/interior/bar-liquor-shelves.png", alt: "Étagères de spiritueux", category: "interieur" },
  { id: 16, src: "/images/interior/bar-bartender.png", alt: "Ambiance du bar", category: "interieur" },
  { id: 17, src: "/images/interior/vintage-posters.png", alt: "Décoration vintage", category: "interieur" },
  { id: 18, src: "/images/interior/bar-patrons.png", alt: "Ambiance conviviale", category: "interieur" },
  { id: 19, src: "/images/exterior/facade-night.png", alt: "Façade du restaurant", category: "exterieur" },
  { id: 20, src: "/images/exterior/terrasse-umbrellas.png", alt: "Terrasse ombragée", category: "exterieur" },
];

export type GalleryCategory = "all" | "plats" | "desserts" | "interieur" | "exterieur";

// About page content
export const aboutContent = {
  story: [
    "Niché au cœur de Rouen, Chez l'Gros est bien plus qu'un simple restaurant. C'est une institution où se mêlent tradition lyonnaise et passion des produits du marché.",
    "Depuis son ouverture, notre bistrot s'est fait une réputation grâce à sa cuisine sincère et généreuse. Ici, pas de fioritures inutiles, juste des produits de qualité sublimés par un savoir-faire artisanal.",
    "Notre patron, véritable personnage du quartier, accueille chaque convive comme un ami. Son humour et sa bonhomie font partie intégrante de l'expérience Chez l'Gros.",
  ],
  
  chef: {
    name: "Le Patron",
    philosophy: "La cuisine, c'est avant tout du cœur et des produits qui parlent d'eux-mêmes. Je sélectionne chaque matin le meilleur du marché pour vous proposer des plats qui ont du goût et de l'âme.",
  },
};

// Time slots for reservation
export const timeSlots = {
  lunch: ["12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30"],
  dinner: ["19:30", "19:45", "20:00", "20:15", "20:30", "20:45"],
};

// Occasions for reservation
export const occasions = [
  { value: "none", label: "Aucune occasion particulière" },
  { value: "birthday", label: "Anniversaire" },
  { value: "anniversary", label: "Anniversaire de couple" },
  { value: "business", label: "Repas d'affaires" },
  { value: "romantic", label: "Dîner romantique" },
  { value: "friends", label: "Entre amis" },
  { value: "family", label: "En famille" },
  { value: "other", label: "Autre occasion" },
];

// Zone preferences
export const zonePreferences = [
  { value: "any", label: "Aucune préférence" },
  { value: "indoor", label: "En salle" },
  { value: "terrace", label: "En terrasse (si météo favorable)" },
  { value: "bar", label: "Au bar" },
];
