"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";

export default function FreshnessSection() {
    const product = products[0];

    return (
        <section className="bg-orange-900 py-32 px-6 md:px-12 text-white relative overflow-hidden">
            {/* Background noise/pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-8"
                >
                    {product.freshnessSection.title}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-3xl font-light text-orange-100/90 leading-relaxed mb-16"
                >
                    {product.freshnessSection.description}
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {product.features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="p-8 rounded-2xl bg-orange-800/50 backdrop-blur-sm border border-orange-700/50 hover:bg-orange-800 transition-colors"
                        >
                            <div className="text-xl font-bold mb-2 text-orange-200">0{i + 1}</div>
                            <div className="text-lg font-medium">{feature}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
