'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Share2, Scale } from 'lucide-react';

export function EthicalModelSection() {
    const points = [
        {
            icon: Shield,
            title: "자동 암호화 처리",
            desc: "감정 데이터를 이미지로 변환하여 자동 암호화가 이루어집니다. 사용자의 직접적인 오더나 개인정보를 기록하지 않습니다."
        },
        {
            icon: Lock,
            title: "온디바이스 처리",
            desc: "모든 감정 분석은 사용자의 기기 내에서 실시간으로 처리되며, 외부 서버로 전송되지 않습니다."
        },
        {
            icon: Share2,
            title: "파트너 중심",
            desc: "자동차, 홈 IoT, 콘텐츠 플랫폼 등 파트너사에게 기술만 제공하며, 최종 사용자와의 관계는 파트너가 관리합니다."
        },
        {
            icon: Scale,
            title: "투명한 운영",
            desc: "감정 데이터의 사용 목적과 범위를 명확히 하며, 파트너사와 함께 윤리적 가이드라인을 준수합니다."
        }
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] border-t border-white/5 overflow-hidden">
            {/* Minimalist Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="text-center mb-20 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-amber-500 font-sans text-xs tracking-[0.4em] uppercase font-medium"
                    >
                        Ethical Business Model
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-stone-100"
                    >
                        우리는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">API/SDK만</span> 제공합니다
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-stone-400 max-w-2xl mx-auto font-light"
                    >
                        감정 데이터의 민감성을 존중하며, 도덕적 책임을 다하는 기업으로 성장합니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {points.map((point, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-3xl bg-stone-100/[0.02] border border-stone-100/10 hover:border-amber-500/30 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors">
                                <point.icon className="text-amber-500 w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-serif text-stone-100 mb-4">{point.title}</h3>
                            <p className="text-stone-400 text-[15px] leading-relaxed font-light">
                                {point.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-20 p-8 rounded-3xl bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-stone-100/5 text-center"
                >
                    <p className="text-stone-400 italic font-light">
                        "기술은 강력하지만, 사용 방식은 신중해야 합니다. <br className="hidden md:block" />
                        LMPD는 감정 AI의 힘을 인정하면서도, 그 책임을 결코 잊지 않습니다."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
