'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';

export function PermaCard() {
    return (
        <div className="relative h-full p-10 flex flex-col justify-between group">
            <div className="relative z-10">
                <h3 className="text-2xl font-serif text-stone-100 mb-2">Rational Analysis</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed max-w-[200px]">
                    객관적 지표와 PERMA 데이터를 시각화하여 당신의 심리적 구조를 분석합니다.
                </p>
            </div>

            {/* Geometric Crystal Visual - Warm Amber */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-700">
                {/* Rotating Crystal Layers */}
                <motion.div
                    className="absolute w-48 h-48 border border-amber-300/20 bg-amber-500/5 backdrop-blur-md rotate-45"
                    animate={{ rotate: [45, 225] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute w-32 h-32 border border-stone-300/20 bg-stone-500/5 backdrop-blur-md rotate-12"
                    animate={{ rotate: [12, -348] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                <Hexagon className="text-amber-100/80 w-16 h-16 animate-pulse" strokeWidth={1} />
            </div>

            <div className="relative z-10 mt-auto">
                <span className="text-[10px] text-amber-500/80 font-mono tracking-widest uppercase">System: Rational</span>
            </div>
        </div>
    );
}
