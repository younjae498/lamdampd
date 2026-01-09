'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
    const [isPointer, setIsPointer] = useState(false);
    const [theme, setTheme] = useState('white'); // 'white' or 'zen-calm', etc.

    // Mouse position
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for cursor
    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Check if hovering over clickable element
            const target = e.target as HTMLElement;
            const isClickable = window.getComputedStyle(target).cursor === 'pointer';
            setIsPointer(isClickable);

            // Reactive Color Logic
            if (target.closest('.group')) {
                setTheme('zen-joy');
            } else if (target.tagName === 'H1' || target.tagName === 'H2') {
                setTheme('soul-cyan');
            } else {
                setTheme('white');
            }
        };

        window.addEventListener('mousemove', moveMouse);
        return () => window.removeEventListener('mousemove', moveMouse);
    }, [mouseX, mouseY]);

    const colors: Record<string, string> = {
        white: '#ffffff',
        'zen-joy': '#fbbf24',
        'soul-cyan': '#22d3ee'
    };

    return (
        <>
            {/* Main Cursor Dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 rounded-full mix-blend-difference pointer-events-none z-[9999]"
                animate={{
                    backgroundColor: colors[theme],
                    scale: isPointer ? 1.5 : 1
                }}
                style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
            />

            {/* Trailing Organic Aura */}
            <motion.div
                className="fixed top-0 left-0 rounded-full border pointer-events-none z-[9998]"
                animate={{
                    width: isPointer ? 80 : 40,
                    height: isPointer ? 80 : 40,
                    opacity: isPointer ? 0.6 : 0.2,
                    borderColor: colors[theme],
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%'
                }}
            />

            {/* Inner Glow Center */}
            {isPointer && (
                <motion.div
                    className="fixed top-0 left-0 w-20 h-20 rounded-full blur-xl pointer-events-none z-[9997]"
                    animate={{ backgroundColor: colors[theme], opacity: 0.15 }}
                    style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
                />
            )}
        </>
    );
}
