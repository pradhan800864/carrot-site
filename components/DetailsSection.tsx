"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { products } from "@/data/products";

export default function DetailsSection() {
    const product = products[0];

    return (
        <section className="min-h-screen bg-white text-orange-950 py-24 px-6 md:px-12 flex items-center relative overflow-hidden">
            {/* Decorative Background Blob */}
            <div className="absolute -right-32 top-0 w-[500px] h-[500px] bg-orange-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative h-[600px] w-full rounded-3xl overflow-hidden bg-orange-50"
                >
                    <Image
                        src={product.folderPath + "/bottle.jpg"}
                        alt={product.detailsSection.imageAlt}
                        fill
                        className="object-cover mix-blend-multiply"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent" />
                </motion.div>

                {/* Text Side */}
                <div className="space-y-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600 mb-6 font-sans">
                            {product.detailsSection.title}
                        </h2>
                        <p className="text-xl md:text-2xl text-orange-800/80 leading-relaxed">
                            {product.detailsSection.description}
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-3 gap-6 pt-8 border-t border-orange-100"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        {product.stats.map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-3xl font-bold text-orange-600">{stat.val}</div>
                                <div className="text-sm font-medium text-orange-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
