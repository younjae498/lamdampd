'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function TestsExperienceSection() {
    return (
        <section className="relative py-32 px-4 bg-[#000000] border-t border-stone-100/5">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-24 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full border border-stone-100/10 bg-stone-100/5 backdrop-blur-md text-xs font-medium tracking-[0.3em] uppercase text-stone-400 mt-10"
                    >
                        Experience Labs: Discover Yourself
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif text-stone-100 tracking-tight"
                    >
                        말하지 않아도 마음을 읽어<br />
                        당신에게 가장 필요한 기능과 위안을 건네는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-stone-200 via-amber-200 to-stone-400 italic">기술적 배려</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-stone-400 text-lg font-normal max-w-2xl mx-auto leading-relaxed"
                    >
                        스스로도 몰랐던 감정 패턴을 발견하고, 숨겨진 당신을 탐험하세요.<br />
                        <span className="text-stone-300">우리의 실험실에서 당신의 마음이 보내는 신호를 해석해 드립니다.</span>
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Test 1: 나의 바다를 찾아서 */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="group relative min-h-[500px] md:min-h-[450px] rounded-[32px] md:rounded-[40px] overflow-hidden border border-stone-100/10 bg-black/40 backdrop-blur-sm"
                    >
                        <Link href="https://perma.lamdampd.com" target="_blank" className="block w-full h-full min-h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-stone-500/10 to-transparent opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                            <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-between">
                                <div className="flex gap-2">
                                    <span className="px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-stone-100/10 backdrop-blur-md border border-stone-100/10 text-[9px] md:text-[10px] text-stone-200 font-medium uppercase tracking-widest">
                                        PERMA 모델 분석
                                    </span>
                                </div>
                                <div className="space-y-4 md:space-y-6">
                                    <div>
                                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-stone-100 mb-3 md:mb-4 leading-tight tracking-tighter">나의 바다를 찾아서</h3>
                                        <p className="text-stone-400 text-base md:text-lg font-normal max-w-sm leading-relaxed mb-6 md:mb-8">
                                            당신만의 행복 지도를 그려보세요. <span className="text-stone-100">3분이면 당신도 몰랐던 진짜 감정들이 눈앞에 펼쳐집니다.</span>
                                        </p>
                                    </div>
                                    <div className="inline-flex items-center gap-3 md:gap-4 px-6 md:px-8 py-3 md:py-4 rounded-full bg-stone-200 text-black font-bold text-base md:text-lg group/btn hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                        <span>나의 바다 탐험하기</span>
                                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Test 2: Prism Connection */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="group relative min-h-[500px] md:min-h-[450px] rounded-[32px] md:rounded-[40px] overflow-hidden border border-amber-500/20 bg-black/40 backdrop-blur-sm"
                    >
                        <Link href="https://prism.lamdampd.com" target="_blank" className="block w-full h-full min-h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            {/* Beta Tag */}
                            <div className="absolute top-6 left-6 md:top-12 md:left-12">
                                <span className="px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-amber-500/90 text-[9px] md:text-[10px] text-white font-bold uppercase tracking-widest shadow-2xl shadow-amber-500/50">
                                    Software Launching
                                </span>
                            </div>

                            <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end">
                                <div className="space-y-4 md:space-y-6">
                                    <div>
                                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-stone-100 mb-3 md:mb-4 leading-tight tracking-tighter">Prism Connection</h3>
                                        <p className="text-stone-400 text-base md:text-lg font-normal max-w-sm leading-relaxed mb-6 md:mb-8">
                                            세상에 단 하나뿐인 당신의 감정 DNA를 발견하세요. <span className="text-amber-400">AI가 그려내는 나만의 감정 지문</span>을 확인해 보세요.
                                        </p>
                                    </div>
                                    <div className="inline-flex items-center gap-3 md:gap-4 px-6 md:px-8 py-3 md:py-4 rounded-full bg-amber-500 text-white font-bold text-base md:text-lg group/btn hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                                        <span>나의 감정 지문 보기</span>
                                        <ExternalLink className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
