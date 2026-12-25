/** Single source for company details. Change them here and the whole site updates. */
export const site = {
  name: "Salt N Crystals",
  tagline: "Bringing Nature’s Minerals to the World",
  url: "https://www.saltncrystals.com",
  description:
    "Himalayan pink salt from Lahore, Pakistan. Edible salt, animal licking salt, home decor, solid rock salt and salt tiles for retail, wholesale and export.",
  email: "info@saltncrystals.com",
  address: "543-F Block, Sector-II, DHA XI, Lahore, Pakistan",
  phones: [
    { label: "Telephone", display: "+92 42 36279513", href: "tel:+924236279513" },
    { label: "Mobile", display: "+92 332 4011115", href: "tel:+923324011115" },
    { label: "Mobile", display: "+92 333 1449921", href: "tel:+923331449921" },
  ],
} as const;

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/wholesale", label: "Wholesale and export" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Shown on /photo-credits. The Creative Commons licences require this. */
export const photoCredits = [
  {
    subject: "Animal salt licks",
    author: "Danishmaqbool",
    source: "https://commons.wikimedia.org/wiki/File:Animal_Salt_Licks.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Heart-shaped tea light holder, Himalayan salt",
    author: "Olga Ernst",
    source: "https://commons.wikimedia.org/wiki/File:Heart-shaped_tea-light_candle_holder,_Himalayan_salt.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Rock salt",
    author: "© Kameraprojekt Graz 2015 / Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:15-08-09_193839_M%3DC_Salz.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Salt bricks inside the Khewra salt mine",
    author: "Shahzaib Damn Cruze",
    source: "https://commons.wikimedia.org/wiki/File:Inside_Khewra_Salt_Mines1.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Crystal deposits on the walls of the Khewra salt mine",
    author: "Shikari7",
    source: "https://commons.wikimedia.org/wiki/File:Khewra_Salt_Mine_-_Crystal_Deposits_on_the_mine_walls.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
];
