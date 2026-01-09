'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function VisualTechSection() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % 2);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const visuals = [
        {
            src: "/images/pesma-visual-1.jpg",
            title: "Layer A: Topographic Manifold",
            desc: "Neural Prism Output: Topographic Manifold Projection representing high-dimensional emotional resonance.",
            color: "text-emerald-400"
        },
        {
            src: "/images/pesma-visual-2.png",
            title: "Layer B: Vector Field Map",
            desc: "Neural Prism Output: Vector Field & Gradient Map showing the velocity and direction of emotional shifts.",
            color: "text-violet-400"
        }
    ];

    const vectors = [
        "/assets/pesma/pesma-7.png",
        "/assets/pesma/pesma-8.png",
        "/assets/pesma/pesma-9.png",
        "/assets/pesma/pesma-11.png"
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Image Display */}
                    <div className="relative aspect-video rounded-[32px] overflow-hidden border border-stone-100/10 bg-black group">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={visuals[index].src}
                                    alt={visuals[index].title}
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* Overlay Label */}
                        <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-black/20 to-transparent">
                            <motion.div
                                key={index}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className={`font-mono text-xs uppercase tracking-widest mb-2 ${index === 0 ? 'text-amber-400' : 'text-orange-400'}`}>
                                    {visuals[index].title}
                                </div>
                                <p className="text-stone-400 text-sm font-light max-w-sm">
                                    {visuals[index].desc}
                                </p>
                            </motion.div>
                        </div>

                        {/* Progress Indicators */}
                        <div className="absolute top-8 right-8 flex gap-2">
                            {visuals.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-12 h-1 rounded-full bg-white/10 overflow-hidden transition-all duration-300 ${i === index ? 'w-24' : 'w-12'}`}
                                >
                                    {i === index && (
                                        <motion.div
                                            initial={{ x: "-100%" }}
                                            animate={{ x: "0%" }}
                                            transition={{ duration: 5, ease: "linear" }}
                                            className="h-full bg-white/40"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl font-serif text-stone-100 mb-8"
                        >
                            개인별 감정 패턴의<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 italic">시각적 차이</span>
                        </motion.h2>
                        <p className="text-stone-400 font-light leading-relaxed mb-12">
                            동일한 자극도 개인의 심리적 기제에 따라 완전히 다른 연산 결과로 나타납니다.
                            이러한 복잡성을 2D 이미지로 변환하여 직관적으로 비교·분석합니다.
                        </p>

                        <div className="grid grid-cols-4 gap-4">
                            {vectors.map((src, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="aspect-square rounded-2xl overflow-hidden border border-stone-100/5 bg-stone-100/[0.02] hover:border-stone-100/20 transition-all p-2"
                                >
                                    <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all">
                                        <Image src={src} alt={`Vector ${i}`} fill className="object-contain opacity-60 hover:opacity-100" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="mt-4 text-[10px] text-stone-600 font-mono tracking-widest uppercase text-center">
                            Sample Emotion Vectors (7, 8, 9, 11)
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
