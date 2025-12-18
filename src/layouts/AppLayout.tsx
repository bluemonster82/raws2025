import React, { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSlideshow from "../components/HeroSlideshow";

export type AppLayoutProps = {
    children?: ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Helper function to check if link is active
    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50 text-gray-900">

            {/* Header / Navbar */}
            <header
                className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#323437]/80 shadow-lg backdrop-blur-sm" : "bg-[#323437]"
                    }`}
            >
                <div className="container mx-auto flex items-center justify-between py-4 px-6">
                    {/* Logo */}
                    <Link to="/">
                        <img
                            src="/images/New-RA-Logo-1.png"
                            alt="Rail‑Ability Ltd"
                            className="h-10 md:h-12 object-contain"
                        />
                    </Link>

                    {/* Navigation */}
                    <nav className="space-x-6 text-lg">
                        <Link
                            to="/"
                            className={`text-white hover:text-[#eb8909] transition-colors ${isActive('/') ? 'text-[#FFD200] font-semibold' : ''}`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/about"
                            className={`text-white hover:text-[#eb8909] transition-colors ${isActive('/about') ? 'text-[#FFD200] font-semibold' : ''}`}
                        >
                            About
                        </Link>
                        <Link
                            to="/products"
                            className={`text-white hover:text-[#eb8909] transition-colors ${isActive('/products') ? 'text-[#FFD200] font-semibold' : ''}`}
                        >
                            Products
                        </Link>
                        <a
                            href="#contact"
                            className="text-white hover:text-[#eb8909] transition-colors"
                        >
                            Contact
                        </a>
                        <Link
                            to="/#news"
                            className="text-white hover:text-[#eb8909] transition-colors"
                        >
                            News
                        </Link>
                        <a
                            href="#"
                            className="text-white hover:text-[#eb8909] transition-colors"
                        >
                            Employee Login
                        </a>
                    </nav>
                </div>
            </header>

            {/* Hero Section with Slideshow */}
            <section className="relative bg-gray-100 overflow-hidden">
                <div className="container mx-auto flex flex-col md:flex-row items-center py-24 px-6 gap-8">
                    {/* Text Content */}
                    <div className="md:w-1/2 space-y-6 text-center md:text-left">
                        <motion.h2
                            className="text-5xl font-extrabold leading-tight"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            Specialist Rail Plant Engineering
                        </motion.h2>
                        <motion.p
                            className="text-gray-700 text-lg max-w-lg"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            Award-winning UK SME manufacturing and converting Road-Rail mobile plant for railway maintenance and infrastructure worldwide.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <a
                                href="#contact"
                                className="inline-block bg-[#FFD200] text-[#1A1A1A] font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-[#ffbf00] transition"
                            >
                                Get in Touch
                            </a>
                        </motion.div>
                    </div>

                    {/* Slideshow */}
                    <div className="md:w-1/2 mt-10 md:mt-0 w-full h-[400px] md:h-[500px]">
                        <HeroSlideshow />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="flex-1 container mx-auto py-16 px-6 space-y-20">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-[#323437] text-white py-10">
                <div className="container mx-auto text-center space-y-2 text-sm">
                    <p>Rail‑Ability Ltd — Tollgate Drive, Stafford, ST16 3HS, UK</p>
                    <p>Phone: +44 1785 214747</p>
                    <p>Email: mail@railability.co.uk</p>
                    <p>© 2025 Rail‑Ability Ltd. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
