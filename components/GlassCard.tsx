import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true }: GlassCardProps) {
    return (
        <div
            className={cn(
                "glass-card rounded-2xl p-8 border border-white/10 transition-all duration-500",
                hoverEffect && "hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-1",
                className
            )}
        >
            {children}
        </div>
    );
}
