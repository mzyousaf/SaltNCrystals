/** Single source for company details. Change them here and the whole site updates. */
export const site = {
  name: "Salt N Crystals",
  tagline: "Bringing Nature’s Minerals to the World",
  url: "https://www.saltncrystals.com",
  description:
    "Himalayan pink salt from Lahore, Pakistan. Edible salt, animal licking salt, home decor, solid rock salt and salt tiles for retail, wholesale and export.",
  email: "info@saltncrystals.com",
  address: "543-F Block, Sector-II, DHA XI, Lahore, Pakistan",
  // The second mobile number is left out on purpose: the packaging says
  // 0323 4011115 and the company profile says 0332 4011115. Add it once confirmed.
  phones: [
    { label: "Telephone", display: "+92 42 36279513", href: "tel:+924236279513" },
    { label: "Mobile", display: "+92 333 1449921", href: "tel:+923331449921" },
  ],
} as const;

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/wholesale", label: "Wholesale and export" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
