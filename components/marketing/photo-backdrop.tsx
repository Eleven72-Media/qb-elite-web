import Image from "next/image";

/**
 * Full-bleed camp photo behind a dark section. The navy gradients keep
 * the white type on the left legible while the photo stays visible on
 * the right. The parent section must be `relative` and `overflow-hidden`,
 * and its content must be positioned so it stacks above the photo.
 */
export function PhotoBackdrop({
  src,
  mobileSrc,
  position = "object-center",
  priority = false,
}: {
  src: string;
  /** Optional tall crop shown below `md`, when the wide photo would cut people off. */
  mobileSrc?: string;
  /** Tailwind object-position classes; set per photo so faces stay in frame. */
  position?: string;
  priority?: boolean;
}) {
  return (
    <>
      {mobileSrc && (
        <Image
          src={mobileSrc}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, 1px"
          className="object-cover object-top md:hidden"
        />
      )}
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${position} ${mobileSrc ? "hidden md:block" : ""}`}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-brand-navy/45 md:bg-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/70 to-brand-navy/15"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-brand-navyDeep/85 via-brand-navy/25 to-brand-navy/20"
      />
    </>
  );
}
