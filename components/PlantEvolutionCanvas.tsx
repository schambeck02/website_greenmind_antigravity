"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform, motion, AnimatePresence } from "framer-motion";

// Die drei Bilder in der Reihenfolge: krank -> gesund -> Handy
const IMAGES = [
    "/plant_sick.png",      // Kranke Pflanze
    "/plant_healthy.png",   // Gesunde Pflanze
    "/phone_app.png",       // Handy mit App
];

export default function PlantEvolutionCanvas({
    children,
}: {
    children?: React.ReactNode;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // 1. Scroll-linked animation
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // 2. Smooth spring interpolation
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // 3. Image Preloading
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 0; i < IMAGES.length; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = IMAGES[i];
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load image ${IMAGES[i]}`);
                        resolve();
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // 4. Update current image index based on scroll
    useEffect(() => {
        const unsubscribe = smoothProgress.on("change", (value) => {
            // Map scroll progress to image index (0, 1, 2)
            // 0-33% -> Bild 1 (krank)
            // 33-66% -> Bild 2 (gesund)
            // 66-100% -> Bild 3 (Handy)
            if (value < 0.33) {
                setCurrentIndex(0);
            } else if (value < 0.66) {
                setCurrentIndex(1);
            } else {
                setCurrentIndex(2);
            }
        });

        return () => unsubscribe();
    }, [smoothProgress]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#050505]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Image Container with Crossfade */}
                <div className="absolute inset-0">
                    <AnimatePresence mode="sync">
                        {isLoaded && images[currentIndex] && (
                            <motion.img
                                key={currentIndex}
                                src={IMAGES[currentIndex]}
                                alt={`Plant evolution stage ${currentIndex + 1}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        )}
                    </AnimatePresence>
                </div>

                {/* Loading State */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50">
                        Loading Experience...
                    </div>
                )}

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none" />
            </div>

            {/* Scroll-linked Overlays (Children) */}
            <div className="absolute inset-0 pointer-events-none">
                {children}
            </div>
        </div>
    );
}
