"use client";

import { motion } from "framer-motion";
import { Check, Truck, RotateCcw } from "lucide-react";
import { products } from "@/data/products";

export default function BuyNowSection() {
    const product = products[0];

    return (
        <section className="py-24 px-6 bg-orange-50 min-h-screen flex items-center justify-center">
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-orange-500/10">

                {/* Left Side: Summary */}
                <div className="flex flex-col justify-center space-y-8">
                    <div>
                        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Limited Edition</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-orange-950 mt-2 mb-4">{product.name}</h2>
                        <p className="text-xl text-orange-800/60">{product.subName}</p>
                    </div>

                    <div className="space-y-4">
                        {product.buyNowSection.processingParams.map((param, i) => (
                            <div key={i} className="flex items-center gap-3 text-lg text-orange-900">
                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                    <Check className="w-4 h-4" />
                                </div>
                                {param}
                            </div>
                        ))}
                    </div>

                    <div className="pt-8 border-t border-orange-100 space-y-4">
                        <div className="flex gap-4 items-start">
                            <Truck className="w-6 h-6 text-orange-400 shrink-0" />
                            <p className="text-sm text-orange-700">{product.buyNowSection.deliveryPromise}</p>
                        </div>
                        <div className="flex gap-4 items-start">
                            <RotateCcw className="w-6 h-6 text-orange-400 shrink-0" />
                            <p className="text-sm text-orange-700">{product.buyNowSection.returnPolicy}</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Pricing & Cart */}
                <div className="bg-orange-950 rounded-[2rem] p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600 rounded-full blur-[100px] opacity-20 pointer-events-none" />

                    <div className="relative z-10">
                        <div className="flex items-baseline gap-2">
                            <span className="text-6xl font-bold">{product.buyNowSection.price}</span>
                            <span className="text-orange-200/60">{product.buyNowSection.unit}</span>
                        </div>

                        <div className="mt-8 space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-orange-900/50 border border-orange-800 cursor-pointer hover:border-orange-600 transition-colors">
                                <span className="font-medium">Single Bottle</span>
                                <span className="font-bold">{product.buyNowSection.price}</span>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-orange-900/50 border border-orange-500 ring-1 ring-orange-500 cursor-pointer bg-orange-900/80">
                                <span className="font-medium">6-Pack (Best Value)</span>
                                <span className="font-bold">₹700</span>
                            </div>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/25 relative z-10"
                    >
                        Add to Cart
                    </motion.button>
                </div>
            </div>
        </section>
    );
}
