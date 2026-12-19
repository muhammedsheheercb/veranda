export const roomStops = [
  {
    image: "/images/full-house.jpg",
    alt: "The dining room full of guests beneath chandeliers and globe lights",
    title: "A full house",
    note: "Every table taken, under the lights.",
    frame: "room-wide h-[62svh] w-[88vw] md:h-[68svh] md:w-[52rem]",
    sizes: "(min-width: 768px) 900px, 130vw",
  },
  {
    image: "/images/welcome.jpg",
    alt: "Fresh flowers by the door, looking into a full dining room",
    title: "Come on in",
    note: "Flowers at the door, a full room beyond.",
    frame: "h-[64svh] w-[82vw] md:h-[66svh] md:w-[32rem] mt-[3svh]",
  },
  {
    image: "/images/window.jpg",
    alt: "The entrance, front window and chandelier",
    title: "The door",
    note: "The chandelier and the front window.",
    frame: "h-[62svh] w-[82vw] md:h-[68svh] md:w-[34rem]",
  },
  {
    image: "/images/neon-wall.jpg",
    alt: "The neon Veranda sign between two lanterns on the green wall",
    title: "The sign",
    note: "Our name in violet light.",
    frame: "h-[60svh] w-[80vw] md:h-[62svh] md:w-[31rem] mt-[4svh]",
  },
  {
    image: "/images/gold-wall.jpg",
    alt: "A laid table against the gold stone wall and a painting of a flowered gateway",
    title: "Golden stone",
    note: "A laid table beside the gold wall.",
    frame: "h-[64svh] w-[82vw] md:h-[68svh] md:w-[33rem]",
  },
  {
    image: "/images/bar.jpg",
    alt: "The marble bar framed by a star lattice screen",
    title: "The bar",
    note: "Marble, framed by carved stars.",
    frame: "h-[60svh] w-[80vw] md:h-[63svh] md:w-[31rem] mt-[3svh]",
  },
  {
    image: "/images/painting.jpg",
    alt: "A painting of an ancient theatre by the sea above a laid table",
    title: "A window south",
    note: "An old theatre by the sea.",
    frame: "h-[62svh] w-[82vw] md:h-[66svh] md:w-[32rem]",
  },
];

export const acts = [
  {
    name: "Mezze",
    note: "Cold dips and salads from Syria and Lebanon, made for the middle of the table.",
    image: "/images/food/cold-mezze.jpg",
    alt: "A spread of cold mezze plates",
    caption: "to share",
  },
  {
    name: "Hot",
    note: "Fried, baked and grilled small plates, brought to the table hot.",
    image: "/images/food/falafel-hummus.jpg",
    alt: "Falafel, hummus and chopped salad in painted bowls",
    caption: "from the pan",
  },
  {
    name: "Grill",
    note: "Skewers and chops from the charcoal grill, with warm bread alongside.",
    image: "/images/food/grill.jpg",
    alt: "Grilled skewers with mezze and vegetables",
    caption: "from the fire",
  },
];

export const conceptText =
  "Our cooking is Syrian, Lebanese and Mediterranean, and at its core it is simple: fresh, seasonal produce cooked simply and elegantly. Hot and cold mezze made to share, skewers from the charcoal grill, slow-cooked casseroles and freshly baked bread, served the way they are at home. We look forward to welcoming you to Veranda.";

export const courses = [
  {
    kicker: "To start",
    title: "Cold mezze",
    note: "Dips and salads to start, made to pass around.",
    image: "/images/food/cold-mezze.jpg",
    alt: "A spread of cold mezze plates",
  },
  {
    kicker: "From the pan",
    title: "Hot mezze",
    note: "Small plates brought to the table hot.",
    image: "/images/food/falafel-hummus.jpg",
    alt: "Falafel, hummus and chopped salad in painted bowls",
  },
  {
    kicker: "Charcoal",
    title: "The grill",
    note: "Skewers and chops from the grill, with warm bread alongside.",
    image: "/images/food/grill.jpg",
    alt: "Grilled skewers with mezze and vegetables",
  },
  {
    kicker: "Slow cooked",
    title: "Casseroles",
    note: "Home-style stews over rice, brought warm to the table.",
    image: "/images/gold-wall.jpg",
    alt: "A laid table against the gold stone wall",
  },
  {
    kicker: "To finish",
    title: "Sweets",
    note: "Something sweet with your coffee.",
    image: "/images/window.jpg",
    alt: "A table laid by the front window beneath a chandelier",
  },
];

export type Dish = {
  section: string;
  name: string;
  price: string;
  description: string;
};

export const dishes: Dish[] = [
  {
    section: "Soups",
    name: "Lentil Soup",
    price: "£4.50",
    description: "Levantine-style lentil soup. Early Bird dish.",
  },
  {
    section: "Cold Starters (Meze)",
    name: "Muhammara",
    price: "£4.95",
    description:
      "A medium spicy dip from Aleppo with crushed walnuts, crushed wheat, red pepper & herbs, topped with olive oil & served with bread.",
  },
  {
    section: "Hot Starters (Meze)",
    name: "Kibbeh Makli",
    price: "£5.50",
    description:
      "Crushed wheat moistened & shaped, stuffed with minced lamb, onions & spices, deep fried (2 pieces).",
  },
  {
    section: "Grill",
    name: "Chicken Tawook",
    price: "£13.50",
    description:
      "Chicken breast marinated in red tomato sauce mixed with pepper paste, herbs & spices, grilled & placed on skewer, served on a bed of onion & parsley. Served with one choice of chips or rice or Lebanese salad (£2.99 extra). Early Bird dish.",
  },
  {
    section: "Sea Food",
    name: "Sea Bass",
    price: "£17.95",
    description:
      "Sea bass marinated with olive oil, garlic, fresh lemon, herbs and spices, oven cooked, served with special sauces. Served with one choice of chips, rice, salad or bread.",
  },
  {
    section: "Casseroles",
    name: "Chicken Basha",
    price: "£12.50",
    description:
      "Chunks of chicken breast cooked in tomato sauce with onions & peppers, served with rice. Early Bird dish.",
  },
  {
    section: "Sides & Salads",
    name: "Mujadara",
    price: "£5.20",
    description:
      "Whole lentils & rice cooked in vegetable oil & spices, topped with fried onions.",
  },
  {
    section: "Desserts",
    name: "Baklava",
    price: "£6.95",
    description: "A rich sweet pastry with chopped pistachio & honey syrup.",
  },
];

export const marqueeWords = [
  "Mezze",
  "Grills",
  "Casseroles",
  "Fresh bread",
  "Sweets",
];

export const statementWords = "Come for the mezze. Stay for the evening.".split(
  " ",
);

export const tasteCards = [
  {
    image: "/images/food/falafel-table.jpg",
    alt: "Falafel, flatbread, salads and grilled vegetables on a wooden table",
    caption: "Made for sharing",
  },
  {
    image: "/images/food/grill.jpg",
    alt: "Grilled skewers with mezze and vegetables",
    caption: "From the grill",
  },
  {
    image: "/images/food/falafel-hummus.jpg",
    alt: "Falafel, hummus and chopped salad in painted bowls",
    caption: "Falafel and hummus",
  },
  {
    image: "/images/food/cold-mezze.jpg",
    alt: "A spread of cold mezze plates",
    caption: "Cold mezze",
  },
];

export const tasteWords =
  "Fresh, seasonal produce, cooked simply and elegantly".split(" ");

type Tile = { shape: string; caption: string } & (
  | { image: string; alt: string }
  | { sign: string }
);

export const eveningTiles: Tile[] = [
  {
    shape: "aspect-[3/4] rounded-t-full rounded-b-2xl ",
    caption: "A busy evening",
    image: "/images/evening-room.jpg",
    alt: "Guests dining beneath the globe lights and chandeliers",
  },
  {
    shape: "aspect-[4/5] rounded-[50%] max-md:aspect-[16/10]",
    caption: "Enjoy, in Arabic",
    sign: "Sahtein.",
  },
  {
    shape: "aspect-[3/4] rounded-3xl ",
    caption: "By the green wall",
    image: "/images/neon-tables.jpg",
    alt: "Laid tables beneath the green wall and its neon sign",
  },
  {
    shape: "aspect-square rounded-3xl ",
    caption: "Lantern light",
    image: "/images/garden-side.jpg",
    alt: "The green wall with its flowers and lantern",
  },
  {
    shape: "aspect-[4/5] rounded-[50%] max-md:aspect-[16/10]",
    caption: "With pleasure, in Arabic",
    sign: "Bil hana.",
  },
  {
    shape: "aspect-[3/4] rounded-t-full rounded-b-2xl ",
    caption: "At the bar",
    image: "/images/bar-lights.jpg",
    alt: "The bar behind its carved screen, hung with globe lights",
  },
];
