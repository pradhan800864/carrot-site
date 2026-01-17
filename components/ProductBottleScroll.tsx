"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ProductBottleScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Animation values
    const bottleOpacity = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);
    const bottleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.1, 1]);
    const bottleY = useTransform(scrollYProgress, [0, 1], [50, -50]);

    // Dynamic Background Colors
    const bgGradient = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [
            "linear-gradient(180deg, #FFF3E0 0%, #FFFFFF 100%)", // Light Orange
            "linear-gradient(180deg, #FFE0B2 0%, #FFF3E0 100%)", // Medium Orange
            "linear-gradient(180deg, #FFFFFF 0%, #FFF3E0 100%)"  // Back to Light
        ]
    );

    return (
        <div ref={containerRef} className="h-[400vh] relative">
            <motion.div
                style={{ background: bgGradient }}
                className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
            >
                {/* Abstract shapes for visual interest */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-[20%] -right-[20%] w-[80vw] h-[80vw] rounded-full border border-orange-200/30 border-dashed"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[20%] -left-[20%] w-[60vw] h-[60vw] rounded-full border border-orange-200/20"
                    />
                </div>

                {/* Main Bottle */}
                <motion.div
                    style={{ opacity: bottleOpacity, scale: bottleScale, y: bottleY }}
                    className="relative z-20 w-[300px] md:w-[450px] h-[600px] md:h-[850px]"
                >
                    <Image
                        src="/images/carrot/bottle.jpg"
                        alt="Carrot Juice Bottle"
                        fill
                        className="object-contain drop-shadow-2xl mix-blend-multiply"
                        priority
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}
