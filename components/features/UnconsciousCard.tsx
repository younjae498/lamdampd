'use client';

import React from 'react';

export function UnconsciousCard() {
    return (
        <div className="relative h-full p-10 flex flex-col justify-between group">
            <div className="relative z-10">
                <h3 className="text-2xl font-serif text-stone-100 mb-2">Irrational Depth</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed max-w-[200px]">
                    형언할 수 없는 무의식의 흐름을 유기적 파동으로 포착하여 심연의 목소리를 듣습니다.
                </p>
            </div>

            {/* Organic Fluid Visual (CSS Blob) - Warm Earth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-700">
                <div className="relative w-64 h-64">
                    <div className="absolute inset-0 bg-gradient-to-tr from-stone-600 to-amber-900 rounded-full blur-[60px] animate-blob mix-blend-screen" />
                    <div className="absolute top-0 -right-4 w-48 h-48 bg-stone-700 rounded-full blur-[50px] animate-blob animation-delay-2000 mix-blend-screen" />
                    <div className="absolute -bottom-8 left-10 w-56 h-56 bg-amber-800 rounded-full blur-[50px] animate-blob animation-delay-4000 mix-blend-screen" />
                </div>
            </div>

            <div className="relative z-10 mt-auto">
                <span className="text-[10px] text-stone-500 font-mono tracking-widest uppercase">System: Organic</span>
            </div>
        </div>
    );
}
