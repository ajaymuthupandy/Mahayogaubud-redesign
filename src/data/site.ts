export const contact = {
  address: ["Jl. Sri Wedari No.777, Ubud", "Gianyar, Bali 80571"],
  phone: "+62 361 3618503",
  phoneHref: "tel:+623613618503",
  whatsapp: "+62 896 7437 6132",
  whatsappNumber: "6289674376132",
  email: "info@mahayogaubud.com",
  instagram: "https://www.instagram.com/keenandraubud/",
  booking: "https://book-directonline.com/properties/mahayogaubudvilla",
  maps: "https://www.google.com/maps/search/?api=1&query=Mahayoga+Ubud+Villa+Jl.+Sri+Wedari+No.777+Ubud",
  mapEmbed:
    "https://maps.google.com/maps?q=Mahayoga%20Ubud%20Villa%2C%20Jl.%20Sri%20Wedari%20No.777%2C%20Ubud&z=15&output=embed",
};

export const waLink = (text: string) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const nav: { href: string; label: string }[] = [
  { href: "#villas", label: "Villas" },
  { href: "#gallery", label: "Gallery" },
  { href: "#spa", label: "Spa" },
  { href: "#eatery", label: "Eatery" },
  { href: "#contact", label: "Contact" },
];

export const heroSlides = [
  { src: "/images/villa/premier.jpg", caption: "Premier villa, private pool" },
  { src: "/images/hero/22_Living.jpg", caption: "Open-air living" },
  { src: "/images/hero/07_Bedroom.jpg", caption: "Royal bedroom" },
  { src: "/images/hero/01_Lobby.jpg", caption: "Om Swastiastu, welcome" },
  { src: "/images/hero/08_Resto-Counter.jpg", caption: "Keenandra Eatery" },
  { src: "/images/hero/02_Room-1.jpg", caption: "Spa room" },
];

export type Villa = {
  id: string;
  name: string;
  line: string;
  src: string;
  tags: string[];
};

export const villas: Villa[] = [
  {
    id: "premier",
    name: "Premier One Bedroom Villa",
    line: "Spacious, elegantly furnished and opening onto its own pool.",
    src: "/images/villa/premier.jpg",
    tags: ["Private pool", "For couples"],
  },
  {
    id: "royal",
    name: "Royal One Bedroom Villa",
    line: "Generous living areas and the privacy of your own pool.",
    src: "/images/villa/royal.jpg",
    tags: ["Private pool", "For couples"],
  },
  {
    id: "family",
    name: "Family Two Bedroom Villa",
    line: "Two bedrooms, modern comforts and a pool for the whole group.",
    src: "/images/villa/family.jpg",
    tags: ["Private pool", "Families & groups"],
  },
];

export type Treatment = { name: string; minutes: number; price: number; note?: string };
export type SpaGroup = { id: string; title: string; image: string; items: Treatment[] };

// Transcribed from the spa's own printed price list on the original site.
export const spaMenu: SpaGroup[] = [
  {
    id: "massage",
    title: "Massages",
    image: "/images/gallery/15_Service.jpg",
    items: [
      { name: "Balinese full body massage", minutes: 60, price: 350000 },
      { name: "Balinese full body massage", minutes: 90, price: 500000 },
      { name: "Hot stone massage", minutes: 90, price: 600000 },
      { name: "Aroma therapy massage", minutes: 60, price: 470000 },
      { name: "Herbal compress", minutes: 90, price: 750000 },
      { name: "Reflexology massage", minutes: 60, price: 350000 },
      { name: "Foot massage", minutes: 30, price: 180000 },
      { name: "Anti stress massage", minutes: 30, price: 180000 },
      { name: "Tension relief massage", minutes: 30, price: 180000 },
    ],
  },
  {
    id: "body",
    title: "Body treatments",
    image: "/images/gallery/16_Service.jpg",
    items: [
      { name: "Lulur Ayu", minutes: 120, price: 600000 },
      { name: "Green tea scrub", minutes: 120, price: 600000 },
      { name: "Chocolate scrub", minutes: 120, price: 600000 },
      { name: "Balinese boreh", minutes: 120, price: 600000 },
    ],
  },
  {
    id: "packages",
    title: "Packages",
    image: "/images/gallery/13_Service.jpg",
    items: [
      { name: "Mahayoga package", minutes: 120, price: 630000, note: "Sea salt foot wash, Balinese massage, facial, healthy drink" },
      { name: "Healthy package", minutes: 180, price: 1250000, note: "Foot wash, Balinese massage, herbal treatment, herbal bath, facial, drink" },
      { name: "Ayu beauty package", minutes: 210, price: 1190000, note: "Foot wash, Balinese massage, facial, manicure and pedicure, drink" },
    ],
  },
  {
    id: "facial",
    title: "Facial & salon",
    image: "/images/gallery/07_Bathtube.jpg",
    items: [
      { name: "Facial honey", minutes: 60, price: 350000 },
      { name: "Facial Biokos", minutes: 60, price: 370000 },
      { name: "Manicure", minutes: 60, price: 400000 },
      { name: "Pedicure", minutes: 60, price: 400000 },
      { name: "Manicure & pedicure", minutes: 90, price: 600000 },
      { name: "Ear candle", minutes: 30, price: 260000 },
    ],
  },
];

export const idr = (n: number) => `IDR ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

export const eatery = [
  { src: "/images/resto/table.jpg", alt: "Keenandra's open teak dining pavilion under a woven roof" },
  { src: "/images/resto/oriental-breakfast.jpg", alt: "Oriental breakfast served at Keenandra" },
  { src: "/images/resto/american-breakfast.jpg", alt: "American breakfast with eggs and toast" },
  { src: "/images/resto/counter.jpg", alt: "The coffee counter at Keenandra Eatery" },
];

export type Category = "Pool" | "Living" | "Bedroom" | "Bathroom" | "Spa & lobby";
export const categories: Category[] = ["Pool", "Living", "Bedroom", "Bathroom", "Spa & lobby"];

const g = (file: string, cat: Category, alt: string) => ({ src: `/images/gallery/${file}.jpg`, cat, alt });

// Ordered so the default "All" view interleaves categories.
export const gallery = [
  g("30_Pool", "Pool", "Private pool beside the open living pavilion"),
  g("19_Living", "Living", "Open-air living room with teak furniture"),
  g("01_Bedroom", "Bedroom", "Villa bedroom"),
  g("06_Bathtube", "Bathroom", "Flower bath prepared in the tub"),
  g("01_Lobby-1", "Spa & lobby", "Reception greeting at the lobby"),
  g("28_Pool", "Pool", "Turquoise villa pool and garden"),
  g("21_Living", "Living", "Living area looking onto the pool"),
  g("03_Bedroom", "Bedroom", "Villa bedroom"),
  g("11_Bathroom", "Bathroom", "Villa bathroom"),
  g("14_Service", "Spa & lobby", "Flower foot ritual at the spa"),
  g("27_Pool", "Pool", "Pool deck with loungers"),
  g("23_Living", "Living", "Dining corner in the villa"),
  g("05_Bedroom", "Bedroom", "Villa bedroom"),
  g("13_Bathroom", "Bathroom", "Villa bathroom"),
  g("03_Room", "Spa & lobby", "Spa treatment room"),
  g("29_Pool", "Pool", "Pool framed by tropical planting"),
  g("20_Living", "Living", "Sofa and coffee table"),
  g("07_Bedroom", "Bedroom", "Villa bedroom"),
  g("12_Bathroom", "Bathroom", "Villa bathroom"),
  g("09_Decoration", "Spa & lobby", "Balinese decoration"),
  g("22_Living-1", "Living", "Living pavilion with woven ceiling"),
  g("02_Bedroom", "Bedroom", "Villa bedroom"),
  g("14_Bathroom", "Bathroom", "Villa bathroom"),
  g("04_Room", "Spa & lobby", "Spa treatment room"),
  g("24_Living", "Living", "Kitchenette and dining table"),
  g("04_Bedroom", "Bedroom", "Villa bedroom"),
  g("15_Bathroom", "Bathroom", "Villa bathroom"),
  g("10_Decoration", "Spa & lobby", "Balinese decoration"),
  g("25_Living", "Living", "Living area by day"),
  g("06_Bedroom", "Bedroom", "Villa bedroom"),
  g("16_Bathroom", "Bathroom", "Villa bathroom"),
  g("05_Room", "Spa & lobby", "Spa treatment room"),
  g("26_Living", "Living", "Lounge seating"),
  g("08_Bedroom", "Bedroom", "Villa bedroom"),
  g("17_Bathroom", "Bathroom", "Villa bathroom"),
  g("11_Decoration", "Spa & lobby", "Balinese decoration"),
  g("09_Bedroom", "Bedroom", "Villa bedroom"),
  g("18_Bathroom", "Bathroom", "Villa bathroom"),
  g("02_Room-1", "Spa & lobby", "Spa treatment room"),
  g("10_Bedroom", "Bedroom", "Villa bedroom"),
  g("07_Bathtube", "Bathroom", "Petal-filled bathtub"),
  g("12_Service", "Spa & lobby", "Foot wash with petals"),
];
