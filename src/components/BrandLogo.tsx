import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  theme?: "dark" | "light";
  iconOnly?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  theme = "dark",
  iconOnly = false,
  className = "",
}: BrandLogoProps) {
  if (iconOnly) {
    const iconSrc =
      theme === "dark"
        ? "/images/brand/icon-dark.png"
        : "/images/brand/icon-light.png";
    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>
        <Image
          src={iconSrc}
          alt="Open Commerce"
          width={1024}
          height={1024}
          priority
          className={compact ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-xl"}
        />
      </span>
    );
  }

  const logoSrc =
    theme === "dark"
      ? "/images/brand/logo-dark-transparent.png"
      : "/images/brand/logo-light-transparent.png";

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <Image
        src={logoSrc}
        alt="Open Commerce"
        width={theme === "dark" ? 911 : 1024}
        height={theme === "dark" ? 250 : 406}
        priority
        className={compact ? "h-9 w-auto" : "h-10 w-auto md:h-11"}
      />
    </span>
  );
}
