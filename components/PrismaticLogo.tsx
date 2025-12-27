import { cn } from "@/lib/utils";

interface PrismaticLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function PrismaticLogo({ className, size = "lg" }: PrismaticLogoProps) {
  // Size mappings for responsiveness
  const sizeClasses = {
    sm: "w-24 h-24 text-4xl",
    md: "w-40 h-40 text-6xl",
    lg: "w-64 h-64 md:w-80 md:h-80 text-[6rem] md:text-[8rem]",
  };

  return (
    <div className={cn("relative z-20 select-none flex flex-col items-center justify-center", className)}>
      {/* 
          Strict 2x2 Block Logo 
          Font: Inter (Black/Heavy) or System-UI Heavy to mimic the reference blockiness.
          Structure: Grid with minimal gap.
       */}
      <div className={cn("grid grid-cols-2 gap-0 leading-[0.8] tracking-tighter text-white mix-blend-normal font-black", sizeClasses[size])}>
        {/* Top Left: Л (Custom SVG for perfect shape) */}
        <div className="flex items-end justify-end w-full h-full overflow-hidden">
          <svg viewBox="0 0 100 100" className="w-[0.9em] h-[0.9em] fill-white">
            {/* A solid, heavy 'Л' shape */}
            <path d="M15,100 L15,35 L40,10 L80,10 L80,100 L55,100 L55,35 L40,35 L40,100 Z" />
          </svg>
        </div>

        {/* Top Right: M */}
        <div className="flex items-end justify-start w-full h-full overflow-hidden">
          <span className="transform translate-y-[0.08em]">M</span>
        </div>

        {/* Bottom Left: P */}
        <div className="flex items-start justify-end w-full h-full overflow-hidden">
          <span className="transform -translate-y-[0.05em]">P</span>
        </div>

        {/* Bottom Right: D */}
        <div className="flex items-start justify-start w-full h-full overflow-hidden">
          <span className="transform -translate-y-[0.05em]">D</span>
        </div>
      </div>
    </div>
  );
}
