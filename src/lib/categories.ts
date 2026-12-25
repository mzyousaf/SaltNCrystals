import type { StaticImageData } from "next/image";
import type { Credit } from "@/components/photo-credit";
import edible from "@/images/edible.jpg";
import licks from "@/images/licks.jpg";
import decor from "@/images/decor.jpg";
import rock from "@/images/rock.jpg";
import tiles from "@/images/tiles.jpg";

export type Category = {
  slug: string;
  name: string;
  /** Page title and description for search engines. */
  seo: { title: string; description: string };
  summary: string;
  intro: string;
  image: StaticImageData;
  alt: string;
  credit?: Credit;
  options: { name: string; detail: string }[];
  enquiry: string[];
};

export const categories: Category[] = [
  {
    slug: "edible-salt",
    name: "Edible salt",
    seo: {
      title: "Edible Himalayan pink salt",
      description: "Fine, crushed and whole-crystal Himalayan pink salt from Lahore, Pakistan, in 400gm pouches, 200gm bottles, bulk or your own label.",
    },
    summary: "Fine, crushed and whole-crystal pink salt, packed for the kitchen and the shelf.",
    intro:
      "Himalayan pink salt for cooking, seasoning and retail. Choose the grain, then choose how it is packed: our own branded packs, bulk, or your label.",
    image: edible,
    alt: "Pink salt rock with loose pink salt crystals and green leaves",
    options: [
      { name: "Fine pink salt", detail: "Ground salt for cooking, table use and retail packs." },
      { name: "Crushed pink salt", detail: "Crushed to the grain size you need, subject to availability." },
      { name: "Natural salt crystals", detail: "Whole crystals for culinary and decorative use." },
      { name: "400gm zipper pouch", detail: "Resealable retail pouch in Salt N Crystals branding." },
      { name: "200gm bottle", detail: "Glass bottle with a black cap, ready for the shelf." },
    ],
    enquiry: ["Grain size", "Pack format and weight", "Quantity", "Destination country"],
  },
  {
    slug: "animal-licking-salt",
    name: "Animal licking salt",
    seo: {
      title: "Himalayan salt licks for animals",
      description: "Solid Himalayan pink salt licks for livestock and horses, roped or loose, supplied from Lahore, Pakistan for wholesale and export.",
    },
    summary: "Solid pink salt licks for livestock and horses.",
    intro:
      "Solid Himalayan salt that animals can lick as they need it, in the stable, the shed or the field.",
    image: licks,
    alt: "Pile of pink salt licks, each drilled through the middle",
    credit: {
      author: "Danishmaqbool",
      source: "https://commons.wikimedia.org/wiki/File:Animal_Salt_Licks.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    options: [
      { name: "Rope-hung licks", detail: "Drilled and roped so they can hang at the right height." },
      { name: "Loose licks", detail: "Solid pieces to place in a trough or holder." },
    ],
    enquiry: ["Animal type", "Weight per piece", "With or without rope", "Quantity"],
  },
  {
    slug: "home-decor",
    name: "Home decor items",
    seo: {
      title: "Himalayan salt lamps and candle holders",
      description: "Salt lamps and candle holders shaped from natural Himalayan pink salt, supplied from Lahore, Pakistan for retail, wholesale and export.",
    },
    summary: "Salt lamps and candle holders with a warm amber glow.",
    intro:
      "Pieces shaped from natural pink salt. The colour and veining come from the rock, so no two are exactly alike.",
    image: decor,
    alt: "Heart-shaped pink salt candle holder with a lit tealight",
    credit: {
      author: "Olga Ernst",
      source: "https://commons.wikimedia.org/wiki/File:Heart-shaped_tea-light_candle_holder,_Himalayan_salt.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    options: [
      { name: "Salt lamps", detail: "Natural salt on a wooden base, lit from inside." },
      { name: "Candle holders", detail: "Salt pieces hollowed to hold a tealight." },
    ],
    enquiry: ["Item and shape", "Approximate size", "Plug type for lamps", "Quantity"],
  },
  {
    slug: "solid-rock-salt",
    name: "Solid salt rock",
    seo: {
      title: "Solid Himalayan rock salt",
      description: "Natural Himalayan pink rock salt in large rocks and chunks for processing, carving, display or resale, supplied from Lahore, Pakistan.",
    },
    summary: "Unprocessed chunks and boulders of natural pink rock salt.",
    intro:
      "Natural rock salt in solid pieces, for processing, carving, display or resale.",
    image: rock,
    alt: "Piece of raw Himalayan rock salt on a white background",
    credit: {
      author: "© Kameraprojekt Graz 2015 / Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:15-08-09_193839_M%3DC_Salz.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    options: [
      { name: "Large rocks", detail: "Solid pieces for carving, cutting or display." },
      { name: "Chunks", detail: "Smaller broken pieces supplied by weight." },
    ],
    enquiry: ["Piece size range", "Intended use", "Total weight", "Destination country"],
  },
  {
    slug: "salt-tiles",
    name: "Salt tiles",
    seo: {
      title: "Himalayan salt tiles and bricks",
      description: "Himalayan pink salt tiles and bricks for feature walls, salt rooms and interiors, supplied from Lahore, Pakistan for wholesale and export.",
    },
    summary: "Cut pink salt tiles and bricks for walls and interiors.",
    intro:
      "Pink salt cut into tiles and bricks for feature walls, salt rooms and interiors.",
    image: tiles,
    alt: "Stacked Himalayan salt bricks glowing amber, lit from behind",
    options: [
      { name: "Tiles", detail: "Flat pieces cut to size." },
      { name: "Bricks", detail: "Thicker blocks for building up a wall." },
    ],
    enquiry: ["Tile dimensions", "Surface finish", "Area to cover or piece count", "Destination country"],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
