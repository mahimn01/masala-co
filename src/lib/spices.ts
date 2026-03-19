export interface SpiceComposition {
  name: string;
  percentage: number;
  note: string;
}

export interface FlavorProfile {
  heat: number;
  sweet: number;
  earthy: number;
  citrus: number;
  smoky: number;
  floral: number;
}

export interface Spice {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: string;
  priceNum: number;
  weight: string;
  origin: string;
  color: string;
  accentGradient: string;
  composition: SpiceComposition[];
  flavorProfile: FlavorProfile;
  process: { title: string; description: string }[];
  pairsWith: string[];
  featured?: boolean;
}

export const spices: Spice[] = [
  {
    slug: "tandoori-roast",
    name: "Tandoori Roast Blend",
    tagline: "The soul of the clay oven",
    description:
      "A fiery, smoky blend of roasted spices for the perfect tandoori experience.",
    longDescription:
      "Born from the intense heat of Punjab's clay tandoor ovens, this blend captures the essence of street-side tikka and restaurant-quality tandoori dishes. Each spice is individually roasted to unlock volatile oils before being stone-ground and blended by hand. The result is a complex, layered heat that builds slowly and lingers beautifully.",
    price: "$14.99",
    priceNum: 14.99,
    weight: "85g",
    origin: "Inspired by the tandoor ovens of Punjab, India",
    color: "#c4704a",
    accentGradient: "from-red-900/30 to-amber-900/10",
    composition: [
      { name: "Kashmiri Chili", percentage: 25, note: "Vibrant color, mild heat" },
      { name: "Cumin Seeds", percentage: 20, note: "Earthy warmth" },
      { name: "Coriander", percentage: 15, note: "Citrus brightness" },
      { name: "Ginger", percentage: 12, note: "Sharp, warming bite" },
      { name: "Garlic", percentage: 10, note: "Savory depth" },
      { name: "Turmeric", percentage: 8, note: "Golden hue" },
      { name: "Garam Masala", percentage: 5, note: "Complex finish" },
      { name: "Fenugreek", percentage: 3, note: "Maple sweetness" },
      { name: "Black Pepper", percentage: 2, note: "Sharp heat" },
    ],
    flavorProfile: { heat: 7, sweet: 2, earthy: 8, citrus: 4, smoky: 9, floral: 1 },
    process: [
      { title: "Select", description: "Whole Kashmiri chilies and cumin seeds are hand-selected from harvests in Rajasthan and Gujarat." },
      { title: "Roast", description: "Each spice is individually dry-roasted in small iron kadais until the oils bloom and the aroma fills the room." },
      { title: "Grind", description: "Roasted spices are cooled, then stone-ground in a traditional chakki to preserve volatile oils." },
      { title: "Blend", description: "Ground spices are hand-blended in precise proportions and sealed immediately to lock in freshness." },
    ],
    pairsWith: ["Chicken Tikka", "Paneer", "Lamb Chops", "Grilled Vegetables", "Fish Tikka"],
    featured: true,
  },
  {
    slug: "garam-masala",
    name: "Garam Masala",
    tagline: "The king of all spice blends",
    description:
      "Warming layers of cardamom, cinnamon, clove & black pepper, stone-ground fresh.",
    longDescription:
      "Garam Masala — literally 'hot spice' — is the cornerstone of Indian cuisine. Our blend follows a family recipe passed down through four generations, balancing the warmth of cinnamon and clove with the bright complexity of green cardamom and mace. Unlike commercial blends, we use whole spices that are roasted and ground fresh in every batch.",
    price: "$12.99",
    priceNum: 12.99,
    weight: "70g",
    origin: "Family recipe from Lucknow, Uttar Pradesh",
    color: "#d4920a",
    accentGradient: "from-amber-900/30 to-yellow-900/10",
    composition: [
      { name: "Green Cardamom", percentage: 22, note: "Bright, aromatic" },
      { name: "Cinnamon (Ceylon)", percentage: 20, note: "Warm sweetness" },
      { name: "Black Pepper", percentage: 15, note: "Sharp piperine heat" },
      { name: "Cloves", percentage: 12, note: "Intense, warming" },
      { name: "Cumin Seeds", percentage: 10, note: "Earthy base" },
      { name: "Coriander Seeds", percentage: 8, note: "Citrus undertone" },
      { name: "Bay Leaves", percentage: 5, note: "Herbal depth" },
      { name: "Nutmeg", percentage: 4, note: "Sweet, nutty" },
      { name: "Mace", percentage: 4, note: "Delicate warmth" },
    ],
    flavorProfile: { heat: 5, sweet: 6, earthy: 7, citrus: 3, smoky: 4, floral: 6 },
    process: [
      { title: "Source", description: "Green cardamom from Kerala, Ceylon cinnamon from Sri Lanka, Tellicherry peppercorns from Malabar." },
      { title: "Toast", description: "Whole spices are gently toasted in a dry pan until fragrant — never burned, always patient." },
      { title: "Grind", description: "Toasted spices are cooled and ground together in a stone mortar to a fine, aromatic powder." },
      { title: "Rest", description: "The blend rests for 24 hours to allow the oils to marry before being sealed in airtight jars." },
    ],
    pairsWith: ["Butter Chicken", "Dal Makhani", "Biryani", "Chole", "Pulao"],
    featured: true,
  },
  {
    slug: "chai-masala",
    name: "Chai Masala",
    tagline: "The perfect cup, every time",
    description:
      "Aromatic blend for masala chai. Cardamom, ginger, cinnamon & star anise in harmony.",
    longDescription:
      "There's a reason chai wallahs guard their spice ratios — the balance between warming ginger, aromatic cardamom, and sweet cinnamon is an art form. Our Chai Masala is designed to dissolve beautifully into simmering milk and tea, releasing waves of flavor with every sip. One teaspoon transforms ordinary tea into extraordinary chai.",
    price: "$11.99",
    priceNum: 11.99,
    weight: "60g",
    origin: "Inspired by the chai wallahs of Old Delhi",
    color: "#a06e24",
    accentGradient: "from-yellow-900/30 to-orange-900/10",
    composition: [
      { name: "Green Cardamom", percentage: 28, note: "The soul of chai" },
      { name: "Ginger", percentage: 22, note: "Warming spice" },
      { name: "Cinnamon", percentage: 18, note: "Sweet warmth" },
      { name: "Cloves", percentage: 10, note: "Aromatic depth" },
      { name: "Star Anise", percentage: 8, note: "Licorice notes" },
      { name: "Black Pepper", percentage: 7, note: "Gentle heat" },
      { name: "Fennel Seeds", percentage: 4, note: "Sweet anise" },
      { name: "Nutmeg", percentage: 3, note: "Finishing warmth" },
    ],
    flavorProfile: { heat: 4, sweet: 7, earthy: 5, citrus: 2, smoky: 1, floral: 8 },
    process: [
      { title: "Harvest", description: "Cardamom pods are hand-picked at peak ripeness from plantations in the Western Ghats of Kerala." },
      { title: "Dry", description: "Fresh ginger is sliced thin and slowly dehydrated to concentrate its fiery compounds." },
      { title: "Crush", description: "Spices are lightly crushed — not powdered — to release flavor slowly during brewing." },
      { title: "Blend", description: "Mixed in traditional proportions and packed in small batches to preserve the volatile aromatics." },
    ],
    pairsWith: ["Masala Chai", "Golden Milk", "Spiced Cookies", "Rice Pudding", "Hot Chocolate"],
    featured: true,
  },
  {
    slug: "cardamom-pods",
    name: "Cardamom Pods",
    tagline: "The queen of spices",
    description:
      "Premium green cardamom, hand-selected for maximum freshness and aroma.",
    longDescription:
      "Known as the 'Queen of Spices,' our green cardamom pods are sourced directly from small farms in Kerala's Idukki district. Each pod is hand-picked and sun-dried to preserve the intensely aromatic seeds inside. Crack one open and the room fills with a bright, eucalyptus-like fragrance that defines Indian desserts, chai, and biryanis.",
    price: "$16.99",
    priceNum: 16.99,
    weight: "50g",
    origin: "Idukki district, Kerala, India",
    color: "#6b8f4a",
    accentGradient: "from-green-900/30 to-emerald-900/10",
    composition: [
      { name: "Volatile Oils", percentage: 8, note: "Eucalyptol, terpinyl acetate" },
      { name: "Fixed Oils", percentage: 3, note: "Oleic and linoleic acids" },
      { name: "Starch", percentage: 50, note: "Natural carbohydrate" },
      { name: "Fiber", percentage: 20, note: "Outer husk" },
      { name: "Protein", percentage: 11, note: "Seed protein" },
      { name: "Minerals", percentage: 8, note: "Calcium, magnesium, potassium" },
    ],
    flavorProfile: { heat: 1, sweet: 5, earthy: 3, citrus: 4, smoky: 0, floral: 10 },
    process: [
      { title: "Pick", description: "Pods are hand-picked just before full ripeness to lock in the highest concentration of essential oils." },
      { title: "Wash", description: "Freshly picked pods are washed in spring water to remove any field dust or debris." },
      { title: "Dry", description: "Sun-dried on raised bamboo mats for 3-4 days, turned regularly for even drying." },
      { title: "Grade", description: "Sorted by size, color, and aroma. Only the top-grade 'Bold Green' pods make it to our jars." },
    ],
    pairsWith: ["Biryani", "Kheer", "Masala Chai", "Shrikhand", "Gulab Jamun"],
  },
  {
    slug: "turmeric-gold",
    name: "Turmeric Gold",
    tagline: "Liquid sunshine, powdered",
    description:
      "Pure, vibrant turmeric with maximum curcumin content for color and health.",
    longDescription:
      "Our Turmeric Gold is sourced from the Lakadong region of Meghalaya — known for producing turmeric with the highest curcumin content in the world (7-9%, versus the industry average of 2-3%). This means deeper golden color, more potent anti-inflammatory properties, and a richer, more earthy flavor that elevates every dish it touches.",
    price: "$10.99",
    priceNum: 10.99,
    weight: "90g",
    origin: "Lakadong, Meghalaya, India",
    color: "#d4920a",
    accentGradient: "from-yellow-800/30 to-amber-900/10",
    composition: [
      { name: "Curcumin", percentage: 8, note: "Active compound, anti-inflammatory" },
      { name: "Volatile Oils", percentage: 5, note: "Turmerone, ar-turmerone" },
      { name: "Carbohydrates", percentage: 65, note: "Starch base" },
      { name: "Protein", percentage: 8, note: "Plant protein" },
      { name: "Fiber", percentage: 7, note: "Dietary fiber" },
      { name: "Minerals", percentage: 4, note: "Iron, manganese, potassium" },
      { name: "Fats", percentage: 3, note: "Essential fatty acids" },
    ],
    flavorProfile: { heat: 2, sweet: 3, earthy: 10, citrus: 1, smoky: 2, floral: 3 },
    process: [
      { title: "Harvest", description: "Rhizomes are dug up 8-9 months after planting, when the lower leaves begin to yellow." },
      { title: "Boil", description: "Fresh rhizomes are boiled for 45 minutes to gelatinize the starch and distribute curcumin evenly." },
      { title: "Dry", description: "Boiled rhizomes are sun-dried for 10-15 days until moisture content drops below 10%." },
      { title: "Polish", description: "Dried fingers are polished in a drum to remove the rough outer skin, revealing the deep orange interior." },
    ],
    pairsWith: ["Golden Milk", "Dal", "Rice", "Curries", "Smoothies"],
  },
  {
    slug: "biryani-blend",
    name: "Biryani Blend",
    tagline: "Layers of legend",
    description:
      "Complex, layered spices for restaurant-quality biryani at home.",
    longDescription:
      "Biryani is not a dish — it's a ceremony. Our Biryani Blend captures the layered complexity of Hyderabadi dum biryani, where each grain of rice carries a universe of flavor. We combine warming whole spices with aromatic ground blends, including saffron strands, to create a spice mix that transforms basmati rice and protein into something transcendent.",
    price: "$15.99",
    priceNum: 15.99,
    weight: "75g",
    origin: "Inspired by the biryanis of Hyderabad",
    color: "#8b6e4e",
    accentGradient: "from-orange-900/30 to-red-900/10",
    composition: [
      { name: "Shah Jeera", percentage: 15, note: "Royal cumin, delicate" },
      { name: "Green Cardamom", percentage: 14, note: "Aromatic base" },
      { name: "Cinnamon", percentage: 12, note: "Sweet warmth" },
      { name: "Bay Leaves", percentage: 10, note: "Herbal backbone" },
      { name: "Cloves", percentage: 10, note: "Intense aroma" },
      { name: "Black Cardamom", percentage: 8, note: "Smoky depth" },
      { name: "Mace", percentage: 8, note: "Nutmeg's veil" },
      { name: "Star Anise", percentage: 7, note: "Licorice complexity" },
      { name: "Nutmeg", percentage: 6, note: "Warm, sweet" },
      { name: "Saffron", percentage: 5, note: "Luxurious color & aroma" },
      { name: "Black Pepper", percentage: 5, note: "Piperine heat" },
    ],
    flavorProfile: { heat: 3, sweet: 5, earthy: 6, citrus: 2, smoky: 7, floral: 8 },
    process: [
      { title: "Curate", description: "Eleven premium spices are individually sourced from specialist farms across India and Sri Lanka." },
      { title: "Roast", description: "Whole spices are gently roasted separately — each has its own temperature and timing sweet spot." },
      { title: "Layer", description: "Some spices are left whole, others are coarsely cracked, and the rest are finely ground — creating layers of flavor release." },
      { title: "Infuse", description: "Saffron strands are added last, unprocessed, to bloom when you cook — releasing their golden color into the rice." },
    ],
    pairsWith: ["Chicken Biryani", "Lamb Biryani", "Vegetable Biryani", "Pulao", "Kebabs"],
  },
];

export function getSpiceBySlug(slug: string): Spice | undefined {
  return spices.find((s) => s.slug === slug);
}

export function getFeaturedSpices(): Spice[] {
  return spices.filter((s) => s.featured);
}

export function getRelatedSpices(currentSlug: string, limit = 3): Spice[] {
  return spices.filter((s) => s.slug !== currentSlug).slice(0, limit);
}
