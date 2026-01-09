'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroOrb = () => {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<any>(null);
    const { mouse } = useThree();
    const prevMouse = useRef({ x: 0, y: 0 });
    const velocity = useRef(0);

    useFrame((state) => {
        if (!meshRef.current || !materialRef.current) return;
        const { clock } = state;

        // Track Velocity (Fix Ref Access)
        const v = Math.sqrt((mouse.x - prevMouse.current.x) ** 2 + (mouse.y - prevMouse.current.y) ** 2);
        velocity.current = THREE.MathUtils.lerp(velocity.current, v, 0.05);
        prevMouse.current = { x: mouse.x, y: mouse.y };

        // Proximity calculation (less sensitive)
        const dist = Math.sqrt(mouse.x ** 2 + mouse.y ** 2);
        const intensity = Math.max(0, 1 - (dist * 1.2)); // Narrower range, less reactive

        // Very Slow Gentle Breathing (매우 느리고 자연스러운 호흡 - 약 3-4초 주기)
        const breathRate = 0.3 + (intensity * 0.5); // Much slower: 0.3 to 0.8 Hz
        const breath = Math.sin(clock.getElapsedTime() * breathRate) * 0.012;

        // Very Subtle Surface Shimmer (거의 감지되지 않는 미세한 일렁임)
        const shimmer = Math.sin(clock.getElapsedTime() * 2) * 0.004;

        // Gentle Rotation (부드러운 회전)
        const targetRotationX = -mouse.y * 0.05 * intensity;
        const targetRotationY = mouse.x * 0.05 * intensity;
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.03);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, clock.getElapsedTime() * 0.08 + targetRotationY, 0.03);

        // Natural Scale Breathing (자연스러운 호흡)
        const baseScale = 1.25;
        const scaleMod = breath + shimmer;
        const targetScaleZ = baseScale * (1 + scaleMod);
        const targetScaleXY = baseScale * (1 + (scaleMod * 0.5));

        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScaleXY, 0.05);
        meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScaleXY * 1.02, 0.05);
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScaleZ, 0.05);

        // Gentle Floating Position (부드러운 부유)
        const floatY = Math.sin(clock.getElapsedTime() * 0.25) * 0.08;
        const floatX = Math.sin(clock.getElapsedTime() * 0.15) * 0.03;
        const offsetDirX = mouse.x * intensity * 0.08;
        const offsetDirY = mouse.y * intensity * 0.08;

        meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, floatX + offsetDirX, 0.05);
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, floatY + offsetDirY, 0.05);
        meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, breath * 3, 0.05);

        // Warm & Emotional Color Cycle - Earthy & Comforting
        const palette = [
            new THREE.Color("#44403c"), // Warm Stone
            new THREE.Color("#78350f"), // Deep Earth
            new THREE.Color("#57534e"), // Muted Warm Gray
            new THREE.Color("#92400e"), // Deep Amber
        ];

        const time = clock.getElapsedTime() * 0.18;
        const colorIndex = Math.floor(time % 4);
        const nextColorIndex = (colorIndex + 1) % 4;
        const colorMix = time % 1;
        const evolvedColor = new THREE.Color().copy(palette[colorIndex]).lerp(palette[nextColorIndex], colorMix);

        // Gentle Distort and Speed (차분한 흐름)
        // Dynamic Ripple Effect (일렁이는 효과 강화 - 속도 조절)
        const targetDistort = 0.3 + (intensity * 0.2);
        const targetSpeed = 0.8 + (intensity * 0.5);

        materialRef.current.distort = THREE.MathUtils.lerp(materialRef.current.distort, targetDistort, 0.05);
        materialRef.current.speed = THREE.MathUtils.lerp(materialRef.current.speed, targetSpeed, 0.05);
        materialRef.current.color.lerp(evolvedColor, 0.02);
        materialRef.current.emissive.lerp(evolvedColor, 0.02);
        // Calm Breathing Glow - Reduced Intensity
        materialRef.current.emissiveIntensity = 0.15 + (Math.abs(breath) * 1.5);
    });

    return (
        <Sphere args={[1, 128, 128]} ref={meshRef} scale={[1.2, 1.3, 1.2]}>
            <MeshDistortMaterial
                ref={materialRef}
                color="#44403c"
                speed={1.0}
                distort={0.3}
                radius={1}
                roughness={0.4}
                metalness={0.1}
                emissive="#292524"
                emissiveIntensity={0.2}
            />
        </Sphere>
    );
};

const EmotionGradientCanvas = () => {
    return (
        <div className="absolute inset-0 z-0">
            {/* Ambient Aura Background - Warm & Subtle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-stone-800/20 rounded-full blur-[120px] animate-aura" />

            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <HeroOrb />
            </Canvas>
        </div>
    );
};

export default EmotionGradientCanvas;
