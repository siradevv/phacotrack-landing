import Image from "next/image";
import { APP_STORE_URL } from "@/lib/links";

// Apple's official "Download on the App Store" badge. The link carries the
// accessible name, so the image itself is silent (alt="").
export default function AppStoreBadge({
  height = 48,
  priority = false,
  className = "",
}: {
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <a
      href={APP_STORE_URL}
      aria-label="Download PhacoTrack on the App Store"
      className={`inline-block rounded-[10px] transition-opacity hover:opacity-80 ${className}`}
    >
      <Image
        src="/app-store-badge.svg"
        alt=""
        width={Math.round(height * 3.0)}
        height={height}
        priority={priority}
        style={{ height, width: "auto" }}
      />
    </a>
  );
}
