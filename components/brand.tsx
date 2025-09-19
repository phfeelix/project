"use client";

import Image from "next/image";
import Light from "@/public/Prancheta_1_7.svg";
import Dark from "@/public/Prancheta_1_2.svg";
import { useTheme } from "@/lib/theme-context";

interface BrandProps {
  className?: string;
  size?: number;
}

export function Brand({ className, size = 180 }: BrandProps) {
  const { theme } = useTheme();

  return (
    <div className={className} style={{ width: size }}>
      <Image
        src={theme === 'light' ? Dark : Light}
        alt="FiveM Server Logo"
        width={size}
        height={size}
        style={{ height: "auto" }}
        priority
      />
    </div>
  );
}
