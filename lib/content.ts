import type { ImageName } from "./images";

export const contact = {
  email: "nalandaschoolubud@gmail.com",
  phone: "+62 812-3924-649",
  whatsapp: "https://wa.me/628123924649",
  address: "Jl. Banjar Penestanan Kelod, Ubud, Gianyar, Bali 80571",
  maps: "https://www.google.com/maps/search/?api=1&query=Nalanda+Ubud+Penestanan",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.9086082137064!2d115.24752337468044!3d-8.50825448614392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d459c0647e5%3A0x4dcdb86d541b1df5!2sNalanda%20Ubud!5e0!3m2!1sen!2sro!4v1686239345195!5m2!1sen!2sro",
  instagram: "https://www.instagram.com/nalandaubud/",
  intuitiveFlow: "https://www.intuitiveflow.com/",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "why", label: "Why Nālandā" },
  { id: "facilities", label: "Facilities" },
  { id: "events", label: "Events" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
] as const;

/** Photo cards on the turning hero ring, in ring order. */
export const ringCards: { name: ImageName; alt: string; position?: string }[] = [
  { name: "shala-tall", alt: "Mats and bolsters under the carved shala roof", position: "50% 55%" },
  { name: "temple", alt: "Temple shrine in the garden", position: "50% 45%" },
  { name: "dining", alt: "Open-air dining pavilion with a long Balinese table", position: "42% 55%" },
  { name: "mat-marigold", alt: "Folded blanket and marigold on a mat", position: "50% 55%" },
  { name: "garden-house", alt: "Garden path and stone lanterns", position: "38% 50%" },
  { name: "mat-flower", alt: "Blanket and flower offering on a yoga mat", position: "40% 60%" },
];

export const heroTags = ["Retreats", "Teacher training", "Workshops", "Meditation", "Masterclasses", "Photo shoots"];

export const stats = [
  { value: 50, label: "students in the open-air shala" },
  { value: 25, label: "guests at the dining pavilion" },
  { value: 7, label: "days a week, from 06:30" },
];

export const reasons = [
  { title: "Serene natural setting", text: "Lush garden, jungle view and river access in quiet Penestanan." },
  { title: "Competitive pricing", text: "Host your dream event in Ubud without breaking the bank." },
  { title: "Professional support", text: "Our team stays with you from planning to the last session." },
  { title: "Spiritual atmosphere", text: "A consecrated shala with its own temple and Balinese ceremonies." },
  { title: "Yoga tourism hub", text: "Ubud draws practitioners from all over the world to your classes." },
  { title: "Wellness infrastructure", text: "Healthy food, healers and stays are all a short walk away." },
  { title: "Inspiring surroundings", text: "A place that feeds creativity and growth for teachers and students." },
];

export const facilities: { title: string; text: string; image: ImageName; position?: string }[] = [
  { title: "Open-air shala for 50", text: "Massive wooden floor, garden views, natural ventilation and rain covers.", image: "shala-tall", position: "50% 62%" },
  { title: "Consecrated temple area", text: "A sacred space blessed in the Balinese tradition, with its own temple.", image: "temple", position: "50% 45%" },
  { title: "Mats, props and sound", text: "Mats, blocks, bolsters, blankets, microphones, speakers, projector and writing board.", image: "mat-marigold", position: "50% 55%" },
  { title: "Kitchen and dining for 25", text: "Fully equipped kitchen and an open dining pavilion for teas and meals.", image: "dining", position: "50% 55%" },
  { title: "Balinese flower offerings", text: "Fresh flower arrangements for your classes, included with every booking.", image: "mat-flower", position: "35% 60%" },
  { title: "Wi-Fi, restrooms and wardrobe", text: "Wi-Fi on site, two toilets and a shower that doubles as a changing room.", image: "garden-house", position: "30% 50%" },
  { title: "Central location", text: "Walking distance from Ubud centre, with cafés, restaurants and stays nearby.", image: "garden-shala", position: "40% 50%" },
];

export const events = [
  { title: "Yoga classes", text: "Hatha, Vinyasa, Ashtanga or Kundalini" },
  { title: "Workshops and retreats", text: "Intensives and immersive programmes" },
  { title: "Teacher training", text: "A focused space for certification" },
  { title: "Meditation", text: "Mindfulness and inner exploration" },
  { title: "Masterclasses", text: "For visiting and renowned teachers" },
  { title: "Private sessions", text: "One-to-one or small groups" },
  { title: "Photo and video shoots", text: "Natural light and garden backdrops" },
  { title: "Community gatherings", text: "Meetups, group meditations, talks" },
];

export const included = ["Balinese flower arrangements for your classes", "Purified water", "Kirtan, havan and more with our teachers"];
export const onRequest = ["Catering recommendations", "Airport shuttle to and from Denpasar"];

export const nearby = [
  { place: "Tjampuhan Ridge", note: "Rice-field ridge walk", time: "15 min walk" },
  { place: "Bali Bird Walks", note: "Starts near Murni's Warung", time: "15 min walk" },
  { place: "Ubud Market and Palace", note: "Past the Puri Lukisan Museum", time: "25 min walk" },
  { place: "Bintang Supermarket", note: "Groceries and fixed-price souvenirs", time: "Nearby" },
];

export const gallery: { name: ImageName; alt: string; position?: string }[] = [
  { name: "garden-shala", alt: "Shala and temple garden", position: "40% 50%" },
  { name: "shala-interior", alt: "Shala interior set for a class" },
  { name: "shala-mats", alt: "Mats and bolsters laid out in the shala" },
  { name: "drop-in", alt: "Props ready for practice", position: "50% 70%" },
  { name: "mat-marigold", alt: "Mat, blanket and marigold" },
  { name: "garden-above", alt: "Garden and shala seen from above" },
  { name: "shala-tall", alt: "Carved roof above the shala floor", position: "50% 40%" },
  { name: "dining", alt: "Dining pavilion", position: "50% 55%" },
  { name: "class", alt: "A class resting in savasana in the shala" },
  { name: "garden-house", alt: "Garden house and lanterns", position: "35% 50%" },
];
