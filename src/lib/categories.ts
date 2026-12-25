import type { StaticImageData } from "next/image";
import packs from "@/images/packs.jpg";
import lick from "@/images/lick.jpg";
import lamp from "@/images/lamp.jpg";
import rock from "@/images/rock.jpg";
import tiles from "@/images/tiles.jpg";

export type Category = {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  image: StaticImageData;
  alt: string;
  options: { name: string; detail: string }[];
  enquiry: string[];
};

export const categories: Category[] = [
  {
    slug: "edible-salt",
    name: "Edible salt",
    summary: "Fine, crushed and whole-crystal pink salt, packed for the kitchen and the shelf.",
    intro:
      "Himalayan pink salt for cooking, seasoning and retail. Choose the grain, then choose how it is packed: our own branded packs, bulk, or your label.",
    image: packs,
    alt: "Salt N Crystals 400gm zipper pouch and 200gm glass bottle of pink salt",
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
    summary: "Solid pink salt licks for livestock and horses.",
    intro:
      "Solid Himalayan salt that animals can lick as they need it, in the stable, the shed or the field.",
    image: lick,
    alt: "Two pink salt licks, the larger one hung on a rope",
    options: [
      { name: "Rope-hung licks", detail: "Drilled and roped so they can hang at the right height." },
      { name: "Loose licks", detail: "Solid pieces to place in a trough or holder." },
    ],
    enquiry: ["Animal type", "Weight per piece", "With or without rope", "Quantity"],
  },
  {
    slug: "home-decor",
    name: "Home decor items",
    summary: "Salt lamps and candle holders with a warm amber glow.",
    intro:
      "Pieces shaped from natural pink salt. The colour and veining come from the rock, so no two are exactly alike.",
    image: lamp,
    alt: "Glowing salt lamp on a wooden base beside a salt candle holder",
    options: [
      { name: "Salt lamps", detail: "Natural salt on a wooden base, lit from inside." },
      { name: "Candle holders", detail: "Salt pieces hollowed to hold a tealight." },
    ],
    enquiry: ["Item and shape", "Approximate size", "Plug type for lamps", "Quantity"],
  },
  {
    slug: "solid-rock-salt",
    name: "Solid salt rock",
    summary: "Unprocessed chunks and boulders of natural pink rock salt.",
    intro:
      "Natural rock salt in solid pieces, for processing, carving, display or resale.",
    image: rock,
    alt: "Large pink rock salt boulder with smaller chunks around it",
    options: [
      { name: "Large rocks", detail: "Solid pieces for carving, cutting or display." },
      { name: "Chunks", detail: "Smaller broken pieces supplied by weight." },
    ],
    enquiry: ["Piece size range", "Intended use", "Total weight", "Destination country"],
  },
  {
    slug: "salt-tiles",
    name: "Salt tiles",
    summary: "Cut pink salt tiles and bricks for walls and interiors.",
    intro:
      "Pink salt cut into tiles and bricks for feature walls, salt rooms and interiors.",
    image: tiles,
    alt: "Pink salt brick wall with stacked salt tiles in front",
    options: [
      { name: "Tiles", detail: "Flat pieces cut to size." },
      { name: "Bricks", detail: "Thicker blocks for building up a wall." },
    ],
    enquiry: ["Tile dimensions", "Surface finish", "Area to cover or piece count", "Destination country"],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
