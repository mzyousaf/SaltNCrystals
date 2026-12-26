import Image from "next/image";
import pouch from "@/images/pouch.webp";
import jar from "@/images/jar.webp";

/** The two branded retail packs, from the company's own artwork. */
export function Packs() {
  return (
    <div className="flex items-end justify-center gap-[5%] rounded-[4px] bg-mist px-6 py-9 sm:px-8 sm:py-14">
      <Image src={pouch} alt="Salt N Crystals 400gm zipper pouch" sizes="260px" className="w-[52%] max-w-60" />
      <Image src={jar} alt="Salt N Crystals 200gm bottle" sizes="130px" className="w-[26%] max-w-30" />
    </div>
  );
}
