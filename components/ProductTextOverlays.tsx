"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import { products } from "@/data/products";

export default function ProductTextOverlays() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const product = products[0];

    const section1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const section1Y = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

    const section2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const section2Y = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [50, 0, -50]);

    const section3Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]);
    const section3Y = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [50, 0, -50]);

    const section4Opacity = useTransform(scrollYProgress, [0.75, 0.85, 1], [0, 1, 1]);
    const section4Scale = useTransform(scrollYProgress, [0.75, 1], [0.9, 1]);

    return (
        <div ref={containerRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-30">

            {/* Section 1: Hero */}
            <motion.div
                style={{ opacity: section1Opacity, y: section1Y }}
                className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <h1 className="text-7xl md:text-[10rem] font-bold bg-clip-text text-transparent bg-gradient-to-br from-orange-400 to-orange-600 tracking-tighter leading-none mb-4">
                        {product.section1.title}
                    </h1>
                    <p className="text-2xl md:text-4xl font-light text-orange-950/80 tracking-widest uppercase">
                        {product.section1.subtitle}
                    </p>
                </motion.div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: section2Opacity, y: section2Y }}
                className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4"
            >
                <h2 className="text-6xl md:text-8xl font-black text-orange-950/90 mb-8 max-w-4xl tracking-tight">
                    {product.section2.title}
                </h2>
                <p className="text-2xl md:text-3xl font-light text-orange-800/80 max-w-2xl mx-auto leading-relaxed">
                    {product.section2.subtitle}
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: section3Opacity, y: section3Y }}
                className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4"
            >
                <h2 className="text-6xl md:text-8xl font-black text-orange-950/90 mb-8 max-w-4xl tracking-tight">
                    {product.section3.title}
                </h2>
                <p className="text-2xl md:text-3xl font-light text-orange-800/80 max-w-2xl mx-auto leading-relaxed">
                    {product.section3.subtitle}
                </p>
            </motion.div>

            {/* Section 4 */}
            <motion.div
                style={{ opacity: section4Opacity, scale: section4Scale }}
                className="sticky top-0 h-screen flex flex-col items-center justify-end pb-40 text-center px-4"
            >
                <h2 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-t from-orange-600 to-orange-400 mb-6 tracking-tighter">
                    {product.section4.title}
                </h2>
            </motion.div>

        </div>
    );
}
