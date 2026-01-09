'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function IdentitySection() {
    return (
        <section className="relative py-48 px-4 bg-[#000000] overflow-hidden">
            {/* Minimalist Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.03)_0%,transparent_70%)] pointer-events-none" />

            <div className="container mx-auto max-w-5xl relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                    className="space-y-12"
                >
                    <div className="space-y-10">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="bg-stone-100/5 border border-stone-100/10 px-4 py-2 rounded-full text-amber-400 font-sans text-[10px] tracking-[0.4em] uppercase font-bold"
                        >
                            Investor & Partner Vision
                        </motion.span>
                        <h2 className="text-4xl md:text-6xl font-serif text-stone-100 leading-tight tracking-tighter">
                            당신이 꿈꾸던 <span className="text-amber-400 font-medium">'완벽한 하루'</span>의 배경을,<br />
                            우리 엔진은 실시간으로 그려낼 준비가 되어 있습니다.
                        </h2>
                    </div>

                    <div className="w-px h-32 bg-gradient-to-b from-amber-500/50 via-amber-500/10 to-transparent mx-auto" />

                    <div className="max-w-4xl mx-auto space-y-10">
                        <p className="text-stone-300 text-2xl md:text-3xl font-serif font-light leading-snug">
                            "10년 후, <span className="text-amber-400 font-semibold">모든 디지털 서비스가 감정을 이해</span>할 것입니다.<br />
                            그때 <span className="text-stone-100 font-medium">세상은 우리 기술 위에서 돌아갑니다</span>."
                        </p>

                        <div className="space-y-8 pt-4">
                            <p className="text-stone-400 text-xl md:text-2xl font-sans font-light leading-relaxed">
                                자동차, 스마트폰, 금융, 의료—<br />
                                인간이 매일 쓰는 모든 것이 <span className="text-stone-100 font-medium">감정을 읽는 세상</span>.
                            </p>

                            <p className="text-stone-100 text-2xl md:text-3xl font-sans font-medium leading-relaxed">
                                <span className="text-amber-400 font-bold">70억 명의 삶</span>이<br />
                                우리가 만든 감정 엔진 위에서 작동합니다.
                            </p>

                            <p className="text-amber-400 text-3xl md:text-4xl font-serif font-bold leading-tight pt-6">
                                우리는 필수 인프라가 됩니다.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
