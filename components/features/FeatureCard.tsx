'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
    title: string;
    description: string;
    type: 'perma' | 'unconscious';
    icon: React.ReactNode;
}

export function FeatureCard({ title, description, type, icon }: FeatureCardProps) {
    const isPerma = type === 'perma';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className={`relative group overflow-hidden rounded-2xl p-8 h-96 flex flex-col justify-end
        ${isPerma
                    ? 'bg-stone-900 border border-white/5 shadow-[0_0_20px_rgba(255,255,255,0.02)]'
                    : 'bg-stone-950/40 backdrop-blur-xl border border-white/5'}
        glass-card-hover cursor-pointer
      `}
        >
            {/* Background Hover Effect */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700
        ${isPerma
                    ? 'bg-gradient-to-br from-amber-900/10 via-stone-800/20 to-transparent'
                    : 'bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-800/20 via-black to-black'}
      `} />

            {/* Floating Orbs for Perma */}
            {isPerma && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-400/10 transition-colors duration-500" />
            )}

            {/* Content */}
            <div className="relative z-10 space-y-4">
                <div className={`w-12 h-12 flex items-center justify-center rounded-lg 
          ${isPerma ? 'bg-stone-100/5 text-amber-500/80' : 'bg-stone-100/5 text-stone-400'}
          group-hover:scale-110 transition-transform duration-300
        `}>
                    {icon}
                </div>

                <h3 className="text-2xl font-bold text-stone-100 group-hover:text-amber-100 transition-all">
                    {title}
                </h3>

                <p className="text-stone-400 group-hover:text-stone-300 transition-colors leading-relaxed">
                    {description}
                </p>
            </div>

            {/* Interactive Border Glow */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/5 rounded-2xl transition-colors duration-300" />
        </motion.div>
    );
}
