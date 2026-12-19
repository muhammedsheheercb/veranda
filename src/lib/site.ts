export const site = {
  name: "Veranda",
  tagline: "Syrian, Lebanese & Mediterranean Cuisine",
  address: "16 Northenden Rd, Sale M33 3BR",
  timeZone: "Europe/London",
} as const;

export const links = {
  home: "/",
  visit: "/#visit",
  /** Preserved from the reference; both routes intentionally resolve to the 404 page. */
  menu: "/menu",
  book: "/book",
  directions:
    "https://www.google.com/maps/search/?api=1&query=Veranda%2C%2016%20Northenden%20Rd%2C%20Sale%20M33%203BR",
  reviews: "https://share.google/uXG4iSnyzbKT8aVG4",
  instagram: "https://www.instagram.com/verandacheshire",
  facebook: "https://www.facebook.com/profile.php?id=100077638391989",
} as const;
