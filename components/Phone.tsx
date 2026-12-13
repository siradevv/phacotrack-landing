import Image from "next/image";

// An iPhone frame around a real app screenshot. Screenshots are simulator
// captures (402×874 pt, no Dynamic Island in the image), resized to 660 px
// wide WebP — the frame draws the island.

const SIZES = {
  lg: "w-[236px] sm:w-[280px] lg:w-[300px]",
  md: "w-[220px] sm:w-[250px]",
  sm: "w-[180px] sm:w-[210px]",
} as const;

export default function Phone({
  src,
  alt,
  size = "md",
  priority = false,
  className = "",
}: {
  src: string;
  /** Describes what the screen shows; announced as one image. */
  alt: string;
  size?: keyof typeof SIZES;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`shrink-0 ${SIZES[size]} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="bg-[#111113] p-[3.2%] shadow-[0_0_0_1.5px_#3a3a3e,inset_0_0_0_1px_rgba(255,255,255,0.10),0_40px_80px_-30px_rgba(16,24,40,0.45),0_18px_36px_-18px_rgba(16,24,40,0.30)] dark:shadow-[0_0_0_1.5px_#4a4a50,inset_0_0_0_1px_rgba(255,255,255,0.10),0_40px_80px_-30px_rgba(0,0,0,0.8)]"
        style={{ borderRadius: "17% / 7.9%" }}
        aria-hidden="true"
      >
        <div
          className="relative aspect-[1206/2622] overflow-hidden bg-white"
          style={{ borderRadius: "14.6% / 6.75%" }}
        >
          <Image
            src={src}
            alt=""
            width={660}
            height={1435}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="h-full w-full object-cover"
          />
          {/* Dynamic Island */}
          <div className="absolute top-[1.25%] left-1/2 h-[4.2%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}
