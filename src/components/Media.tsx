import Image from "next/image";
import Art from "./Art";
import type { ArtName } from "@/lib/content";

interface MediaProps {
  art: ArtName;
  /** Optional real photo path inside /public. When set it replaces the illustration. */
  photo?: string;
  label: string;
  sizes?: string;
  className?: string;
}

/** Fills its (relatively positioned) parent with either a real photo or the matching illustration. */
export default function Media({ art, photo, label, sizes = "(min-width: 1024px) 33vw, 100vw", className = "" }: MediaProps) {
  if (photo) {
    return <Image src={photo} alt={label} fill sizes={sizes} className={`object-cover ${className}`} />;
  }
  return <Art name={art} label={label} className={`absolute inset-0 h-full w-full ${className}`} />;
}
