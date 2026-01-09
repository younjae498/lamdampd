'use client';

import React from 'react';
import EmotionGradientCanvas from './EmotionGradientCanvas';
import { motion, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
    const headline = "보이지 않는 마음을, 데이터로 읽다.";

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.5
            }
        }
    };

    const charVariant: Variants = {
        hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
        show: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const item: Variants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#000000]">
            {/* Organic Orb Background */}
            <EmotionGradientCanvas />

            {/* Content Overlay */}
            <div className="relative z-20 container mx-auto px-10 md:px-48 lg:px-64 text-left pt-32 md:pt-20">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-4xl space-y-8"
                >
                    {/* Tagline */}
                    <motion.div variants={item} className="flex justify-start">
                        <span className="px-4 py-1.5 rounded-full border border-stone-100/10 bg-stone-100/5 backdrop-blur-md text-xs md:text-sm font-medium tracking-[0.3em] uppercase text-stone-300">
                            Neural Prism™ Analysis
                        </span>
                    </motion.div>

                    {/* Headline: Staggered Characters, Two Lines */}
                    <motion.h1
                        className="text-4xl md:text-6xl font-serif font-light leading-tight flex flex-col items-start gap-2"
                        variants={container}
                    >
                        <div className="flex text-stone-100">
                            {headline.split(",")[0].split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    variants={charVariant}
                                    className="inline-block"
                                    style={{ marginRight: char === " " ? "0.2em" : "0" }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                            <motion.span variants={charVariant} className="inline-block">,</motion.span>
                        </div>
                        <div className="flex text-amber-500">
                            {headline.split(",")[1].trim().split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    variants={charVariant}
                                    className="inline-block"
                                    style={{ marginRight: char === " " ? "0.2em" : "0" }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </div>
                    </motion.h1>

                    <motion.p variants={item} className="max-w-xl text-base md:text-lg text-stone-400 font-light leading-relaxed">
                        감정을 이미지로 변환하여 추적하는<br />
                        <span className="font-semibold text-stone-200">감정 이해 솔루션</span>
                    </motion.p>

                    {/* Interaction Button: Black Hole Glow */}
                    <motion.div variants={item} className="pt-12 flex justify-start">
                        <Link href="/technology">
                            <button
                                className="black-hole-glow ml-[-2rem] px-10 py-5 rounded-full font-medium text-lg flex items-center gap-3 transition-all text-stone-100"
                            >
                                기술 알아보기 <ArrowRight size={20} />
                            </button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Ambient Aura Overlay */}
            <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,#0c0a09_100%)] opacity-60" />
        </section>
    );
}
