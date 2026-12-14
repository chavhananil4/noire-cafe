/**
 * All copy, menu data and placeholder details live here so they are easy to edit.
 * Everything marked PLACEHOLDER must be replaced before launch.
 */

export const BRAND = {
  name: "NOIRÉ CAFE",
  word: "NOIRÉ",
  tagline: "Where Every Sip Becomes an Experience.",
} as const;

export const NAV = [
  { label: "Home", id: "home" },
  { label: "Our Story", id: "story" },
  { label: "Menu", id: "menu" },
  { label: "Experience", id: "experience" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
] as const;

// PLACEHOLDER contact details. The .example domain can never belong to a real business.
export const CONTACT = {
  address: ["Your Street Address", "Your City, Postcode", "Your Country"],
  phone: "+00 000 000 0000",
  phoneHref: "tel:+000000000000",
  email: "hello@noirecafe.example",
  hours: [
    { days: "Every day", time: "8:00 am – 10:00 pm" },
    { days: "Last table", time: "9:30 pm" },
  ],
} as const;

// Links go to each network's home page until you have real handles.
export const SOCIAL = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "Facebook", href: "https://www.facebook.com/" },
  { name: "X", href: "https://x.com/" },
] as const;

export type ArtName =
  | "espresso"
  | "cappuccino"
  | "macchiato"
  | "cold"
  | "croissant"
  | "cheesecake"
  | "dessert"
  | "beans"
  | "pour"
  | "window"
  | "latte"
  | "case";

export type MenuCategory = "coffee" | "pastry";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  art: ArtName;
  /** Optional real photo, e.g. "/photos/espresso.jpg" (file in /public/photos). Falls back to the illustration. */
  photo?: string;
}

export const MENU: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "A double ristretto with dark cocoa, orange peel and a long, honeyed finish.",
    price: 3.5,
    category: "coffee",
    art: "espresso",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Espresso, steamed milk and silk-textured foam, dusted with single-origin cacao.",
    price: 4.5,
    category: "coffee",
    art: "cappuccino",
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    description: "Vanilla-scented milk, marked with espresso and a ribbon of slow-cooked salted caramel.",
    price: 5.5,
    category: "coffee",
    art: "macchiato",
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    description: "Twelve-hour cold brew over one clear cube, finished with a cap of cold cream.",
    price: 5,
    category: "coffee",
    art: "cold",
  },
  {
    id: "chocolate-croissant",
    name: "Chocolate Croissant",
    description: "Laminated over three days and baked at dawn around two batons of dark chocolate.",
    price: 4.8,
    category: "pastry",
    art: "croissant",
  },
  {
    id: "cheesecake",
    name: "Cheesecake",
    description: "Baked New York style on a brown-butter biscuit base, glazed with burnt honey.",
    price: 7,
    category: "pastry",
    art: "cheesecake",
  },
  {
    id: "special-desserts",
    name: "Special Desserts",
    description: "A plated dessert from our pastry kitchen that changes with the season. Ask what is on today.",
    price: 9,
    category: "pastry",
    art: "dessert",
  },
];

export const CURRENCY = "USD";

export const STORY = {
  heading: "Roasted slowly. Served without hurry.",
  paragraphs: [
    "NOIRÉ began with one roaster and four stools. We still buy from a small circle of high-altitude farms, roast in batches small enough to taste, and rest every bag before it reaches a cup.",
    "The room is quiet by design: low light, warm wood, and no reason to leave before you are ready.",
  ],
  // PLACEHOLDER quality details. Edit to match your real sourcing.
  quality: [
    { term: "Origin", detail: "Single-estate beans grown between 1,400 and 1,900 metres." },
    { term: "Roast", detail: "Small batches, rested for three days before service." },
    { term: "Water", detail: "Filtered and brewed at 93 °C." },
    { term: "Milk", detail: "From a local dairy, steamed to 62 °C." },
  ],
} as const;

export const JOURNEY = [
  {
    title: "The Bean",
    text: "Grown high, picked at peak ripeness and rested before it ever meets a flame.",
  },
  {
    title: "The Pour",
    text: "Water at 93 °C and a slow extraction. Nothing is rushed, and nothing is wasted.",
  },
  {
    title: "The Steam",
    text: "The first aroma arrives before the first sip. Hold the cup and let it open.",
  },
  {
    title: "The Moment",
    text: "Yours, at a table by the window.",
  },
] as const;

export interface GalleryItem {
  id: string;
  art: ArtName;
  title: string;
  caption: string;
  photo?: string;
}

export const GALLERY: GalleryItem[] = [
  { id: "window", art: "window", title: "The window table", caption: "Late light, a quiet corner." },
  { id: "beans", art: "beans", title: "Fresh from the roaster", caption: "Rested three days, never more than two weeks." },
  { id: "pour", art: "pour", title: "The slow pour", caption: "Twenty-eight seconds, start to finish." },
  { id: "latte", art: "latte", title: "Poured by hand", caption: "Every cup finished at the bar." },
  { id: "case", art: "case", title: "The pastry case", caption: "Baked before we open." },
  { id: "espresso", art: "espresso", title: "The first cup", caption: "Small, dark and exact." },
];

// PLACEHOLDER testimonials. Replace with real guest reviews before launch.
export interface Review {
  id: string;
  name: string;
  detail: string;
  rating: number;
  quote: string;
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Amelia R.",
    detail: "Regular since opening",
    rating: 5,
    quote: "The espresso is the best I have had in years, and nobody hurries you out. I came for coffee and stayed the afternoon.",
  },
  {
    id: "r2",
    name: "Daniel K.",
    detail: "Weekend visitor",
    rating: 5,
    quote: "The croissant is still warm in the middle. The room is dark and calm. It is my favourite place to read.",
  },
  {
    id: "r3",
    name: "Priya S.",
    detail: "Booked for a birthday",
    rating: 5,
    quote: "We reserved the window table. The staff remembered our names by the second round, and the cheesecake was perfect.",
  },
  {
    id: "r4",
    name: "Marco L.",
    detail: "Working lunch",
    rating: 4,
    quote: "Excellent cold coffee and a calm place to work. It fills up on weekends, so book ahead.",
  },
  {
    id: "r5",
    name: "Hana T.",
    detail: "Dessert tasting",
    rating: 5,
    quote: "The special dessert changed my mind about what a café can serve. Beautiful and not at all fussy.",
  },
];
