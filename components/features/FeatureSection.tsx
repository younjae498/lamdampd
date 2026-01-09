'use client';

import React from 'react';
import { PermaCard } from './PermaCard';
import { UnconsciousCard } from './UnconsciousCard';

export function FeatureSection() {
    return (
        <section className="relative py-32 px-4 bg-[#000000] border-t border-white/5">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-24">
                    <span className="text-stone-400 font-mono text-xs tracking-[0.3em] uppercase">Next Generation Internet</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-stone-100 mt-4">The Inevitable Standard</h2>
                    <p className="text-stone-400 mt-6 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        우리는 차세대 인터넷을 만들고 있습니다.<br />
                        <span className="text-stone-200 font-medium">우리 기술은 선택이 아닌, 필수입니다.</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Rational Gateway */}
                    <div className="relative group rounded-3xl overflow-hidden border border-white/5 bg-stone-900/40 backdrop-blur-md h-[500px]">
                        <PermaCard />
                    </div>

                    {/* Irrational Gateway */}
                    <div className="relative group rounded-3xl overflow-hidden border border-white/5 bg-stone-900/40 backdrop-blur-md h-[500px]">
                        <UnconsciousCard />
                    </div>
                </div>
            </div>
        </section>
    );
}

