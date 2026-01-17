import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-orange-950 text-orange-100 py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white">Carrot Juice</h3>
                    <p className="text-orange-200/80">
                        Future of freshness. Pure, cold-pressed vitality delivered to your doorstep.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4">Shop</h4>
                    <ul className="space-y-2 text-orange-200/80">
                        <li><a href="#" className="hover:text-orange-400 transition-colors">All Products</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition-colors">Bundles</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition-colors">Subscription</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4">Support</h4>
                    <ul className="space-y-2 text-orange-200/80">
                        <li><a href="#" className="hover:text-orange-400 transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4">Stay Fresh</h4>
                    <div className="flex gap-2 mb-6">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-orange-900/50 border border-orange-800 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-orange-500"
                        />
                        <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                            →
                        </button>
                    </div>
                    <div className="flex gap-4">
                        <Facebook className="w-5 h-5 hover:text-white cursor-pointer" />
                        <Instagram className="w-5 h-5 hover:text-white cursor-pointer" />
                        <Twitter className="w-5 h-5 hover:text-white cursor-pointer" />
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-orange-900/50 text-center text-sm text-orange-200/50">
                © {new Date().getFullYear()} Carrot Juice Inc. All rights reserved.
            </div>
        </footer>
    );
}
