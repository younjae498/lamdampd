import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export function Section({ children, className, id }: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative w-full py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto",
                className
            )}
        >
            {children}
        </section>
    );
}
