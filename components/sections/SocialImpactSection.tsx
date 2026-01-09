'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Globe, Heart, Eye } from 'lucide-react';

export function SocialImpactSection() {
    const initiatives = [
        {
            icon: Globe,
            title: "맥락 복원",
            desc: "텍스트에 감정의 메타데이터를 부여하여 온라인상의 불필요한 오해와 혐오 갈등을 예방합니다.",
            color: "text-stone-400"
        },
        {
            icon: Heart,
            title: "디지털 치료제",
            desc: "스마트폰과 워치를 '마움 건강 지킴이'로 변화시켜 일상 속 가장 가까운 케어 솔루션을 제공합니다.",
            color: "text-rose-400"
        },
        {
            icon: Eye,
            title: "자폐 스펙트럼 보조",
            desc: "감정을 읽기 어려운 ASD 아동들이 세상과 더 깊이 소통할 수 있도록 돕는 창이 됩니다.",
            color: "text-amber-400"
        }
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            {/* Minimalist Background Glow */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_100%_0%,rgba(245,158,11,0.03)_0%,transparent_70%)] pointer-events-none" />
            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-amber-500 font-sans text-xs tracking-[0.4em] uppercase font-medium block mb-4"
                        >
                            Social Impact
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-serif text-stone-100 mb-12 leading-tight"
                        >
                            안전하고 건강한<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-stone-400">디지털 생태계</span>
                        </motion.h2>

                        <div className="space-y-12">
                            {initiatives.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-6 group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-stone-100/[0.02] border border-stone-100/5 flex items-center justify-center shrink-0 group-hover:bg-stone-100/[0.05] transition-colors">
                                        <item.icon className={`${item.color} w-6 h-6`} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-serif text-stone-100 mb-2 leading-tight">{item.title}</h3>
                                        <p className="text-stone-400 text-[15px] font-light leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-square rounded-[40px] overflow-hidden border border-stone-100/10 bg-gradient-to-br from-amber-500/5 to-stone-500/5 flex items-center justify-center"
                        >
                            <div className="w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full animate-pulse" />
                            <div className="w-32 h-32 bg-stone-500/10 blur-[60px] rounded-full absolute -top-10 -right-10 animate-blob" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
