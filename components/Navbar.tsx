"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import { navLinks, siteConfig } from "@/constants";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)",
                scrolled
                    ? "py-6 glass shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border-b border-white/40"
                    : "bg-transparent py-12"
            )}
        >
            <div className="container mx-auto px-10 flex justify-between items-center">
                <Link
                    href="/"
                    className="text-3xl font-black font-outfit text-gray-900 tracking-tighter group flex items-center gap-3"
                >
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-primary/20">
                        <span className="text-xl font-black">A</span>
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-xl font-black">{siteConfig.name}</span>
                        <span className="text-[8px] font-black uppercase tracking-[0.4em] text-primary">{siteConfig.title.split(' ')[0]}</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-gray-900 transition-all duration-500 group"
                        >
                            {link.name}
                            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full rounded-full" />
                        </Link>
                    ))}
                    <Link
                        href="#contact"
                        className="btn-primary !py-3 !px-8 !text-[10px] uppercase font-black tracking-[0.2em] shadow-xl hover:shadow-primary/30"
                    >
                        Initiate
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden w-12 h-12 flex items-center justify-center text-gray-900 focus:outline-none hover:bg-gray-100 rounded-2xl transition-all duration-500"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-0 w-full md:hidden glass border-t border-white/40 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden"
                    >
                        <div className="flex flex-col space-y-4 px-10 py-16">
                            {navLinks.map((link, idx) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-4xl font-black text-gray-900 group flex items-center justify-between tracking-tighter"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <span>{link.name}</span>
                                        <X size={20} className="opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                                    </Link>
                                </motion.div>
                            ))}
                            <div className="pt-12">
                                <Link
                                    href="#contact"
                                    className="btn-primary w-full shadow-2xl py-8 text-xl font-black tracking-tighter"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Connect Now
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
