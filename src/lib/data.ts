export interface Service {
  id: string
  name: string
  price: string
  priceValue: number
  duration: string
  durationMin: number
  image: string
  popular: boolean
  category: string
  description: string
}

export interface Barber {
  id: string
  name: string
  role: string
  avatar: string
  rating: number
  reviews: number
  specialties: string[]
}

export interface Benefit {
  icon: string
  label: string
  desc: string
}

export interface Membership {
  tier: string
  price: string
  period: string
  benefits: Benefit[]
  color: string
}

export const services: Service[] = [
  { id: "corte-signature", image: "/images/taper_fade.png", name: "Corte Signature", price: "$35", priceValue: 35, duration: "45 min", durationMin: 45, popular: true, category: "cortes", description: "Nuestro corte insignia. Degradado perfecto con navaja." },
  { id: "degrado", image: "/images/taper_fade.png", name: "Degradado", price: "$30", priceValue: 30, duration: "40 min", durationMin: 40, popular: true, category: "cortes", description: "Fade clásico con transición suave. Líneas limpias." },
  { id: "french-crop", image: "/images/french_crop.png", name: "French Crop", price: "$35", priceValue: 35, duration: "45 min", durationMin: 45, popular: true, category: "cortes", description: "Corte texturizado con flequillo desfilado." },
  { id: "wolf-cut", image: "/images/wolf_cut.png", name: "Wolf Cut", price: "$38", priceValue: 38, duration: "50 min", durationMin: 50, popular: true, category: "modernos", description: "Corte salvaje con capas y volumen." },
  { id: "mullet", image: "/images/mullet_men.png", name: "Mullet", price: "$40", priceValue: 40, duration: "50 min", durationMin: 50, popular: false, category: "modernos", description: "Negocio adelante, fiesta atrás. Estilo audaz." },
  { id: "ritual-barba", image: "/images/mullet_men.png", name: "Ritual Barba", price: "$25", priceValue: 25, duration: "30 min", durationMin: 30, popular: true, category: "barba", description: "Perfilado con navaja + toalla caliente + aceite." },
  { id: "pompadour", image: "/images/wolf_cut.png", name: "Pompadour", price: "$38", priceValue: 38, duration: "50 min", durationMin: 50, popular: true, category: "clasicos", description: "Volumen frontal clásico con acabado pulido." },
  { id: "classic-bob", image: "/images/classic_bob.png", name: "Classic Bob", price: "$35", priceValue: 35, duration: "45 min", durationMin: 45, popular: false, category: "clasicos", description: "Corte recto a la altura de la mandíbula." },
  { id: "pixie-cut", image: "/images/pixie_cut.png", name: "Pixie Cut", price: "$35", priceValue: 35, duration: "45 min", durationMin: 45, popular: false, category: "modernos", description: "Corte corto y audaz con textura." },
  { id: "tratamiento-capilar", image: "/images/french_crop.png", name: "Tratamiento Capilar", price: "$45", priceValue: 45, duration: "60 min", durationMin: 60, popular: false, category: "tratamientos", description: "Hidratación profunda + masaje capilar." },
  { id: "color-estilo", image: "/images/classic_bob.png", name: "Color & Estilo", price: "$55", priceValue: 55, duration: "90 min", durationMin: 90, popular: false, category: "tratamientos", description: "Tinte + corte + peinado completo." },
  { id: "buzz-cut", image: "/images/french_crop.png", name: "Buzz Cut", price: "$20", priceValue: 20, duration: "20 min", durationMin: 20, popular: false, category: "clasicos", description: "Corte al ras. Rápido y preciso." },
  { id: "cejas", image: "/images/pixie_cut.png", name: "Diseño de Cejas", price: "$12", priceValue: 12, duration: "15 min", durationMin: 15, popular: false, category: "barba", description: "Perfilado de cejas con pinza y navaja." },
]

export const barbers: Barber[] = [
  { id: "ruben", name: "Rubén", role: "Founder & Master Barber", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80", rating: 4.9, reviews: 342, specialties: ["Degradado", "Corte Signature", "Barba"] },
  { id: "carlos", name: "Carlos", role: "Senior Barber", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80", rating: 4.8, reviews: 278, specialties: ["French Crop", "Wolf Cut", "Pompadour"] },
  { id: "diego", name: "Diego", role: "Style Specialist", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80", rating: 4.7, reviews: 195, specialties: ["Mullet", "Color", "Tratamientos"] },
  { id: "javier", name: "Javier", role: "Master Barber", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80", rating: 4.9, reviews: 411, specialties: ["Degradado", "Pompadour", "Ritual Barba"] },
]

export const membership: Membership = {
  tier: "Gold Member",
  price: "$29.99",
  period: "mes",
  color: "#F5C518",
  benefits: [
    { icon: "content_cut", label: "Cortes Ilimitados", desc: "Hasta 4 por mes" },
    { icon: "face", label: "Barba Incluida", desc: "En cada visita" },
    { icon: "schedule", label: "Prioridad Total", desc: "Reserva anticipada 48h" },
    { icon: "local_bar", label: "Bebida de Cortesía", desc: "Whisky, café o espumante" },
    { icon: "card_giftcard", label: "10% en Productos", desc: "Descuento exclusivo" },
    { icon: "star", label: "Eventos VIP", desc: "Lanzamientos y workshops" },
  ],
}

export const quickSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00",
]
