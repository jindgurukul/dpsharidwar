import Image from "next/image";

type Props = { className?: string; withText?: boolean; uid?: string };

/**
 * School logo (public/photos/logo/main-logo.png). To change the logo everywhere
 * on the site, replace that one file. The white disc sits behind the logo because
 * the PNG is transparent inside its ring, which would otherwise show dark
 * backgrounds through. `withText` / `uid` are kept for compatibility.
 */
export const LOGO_SRC = "/photos/logo/main-logo.png";

export default function Emblem({ className = "h-12 w-12" }: Props) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <span className="absolute inset-[3%] rounded-full bg-white" aria-hidden />
      <Image src={LOGO_SRC} alt="Haridwar DPS logo" fill sizes="(min-width: 640px) 384px, 200px" className="object-contain" />
    </span>
  );
}
