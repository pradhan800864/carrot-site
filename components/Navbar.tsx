"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { ShoppingBag, Menu } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
                scrolled ? "bg-white/80 backdrop-blur-md border-b border-orange-100" : "bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold">
                    C
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-500">
                    Carrot Juice
                </span>
            </Link>

            <div className="flex items-center gap-4">
                <button className="hidden md:block px-6 py-2 rounded-full border border-orange-200 text-orange-800 hover:bg-orange-50 transition-colors font-medium">
                    Our Story
                </button>
                <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-orange-600 text-white font-medium hover:bg-orange-700 transition-all shadow-lg shadow-orange-500/30">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Now</span>
                </button>
                <button className="md:hidden p-2 text-orange-800">
                    <Menu className="w-6 h-6" />
                </button>
            </div>
        </motion.nav>
    );
}
