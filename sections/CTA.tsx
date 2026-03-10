"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ctaContent } from "@/constants";

const CTA = () => {
    return (
        <section className="py-40 relative overflow-hidden bg-white">
            <div className="container mx-auto px-10 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-gray-950 rounded-[5rem] p-20 md:p-32 text-center relative overflow-hidden shadow-[0_100px_150px_-50px_rgba(0,0,0,0.3)]"
                >
                    {/* Architectural Ambient Light */}
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[160px] -z-0 translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] -z-0 -translate-x-1/2 translate-y-1/2" />

                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                    <div className="relative z-10 max-w-5xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-6xl md:text-9xl font-outfit font-black text-white mb-12 tracking-[calc(-0.05em)] leading-[0.8]"
                        >
                            {ctaContent.title} <br />
                            <span className="text-primary tracking-tighter drop-shadow-2xl italic">{ctaContent.titleAccent}</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-gray-400 text-2xl md:text-3xl mb-20 max-w-3xl mx-auto leading-relaxed font-medium tracking-tight"
                        >
                            {ctaContent.description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <Link
                                href="#contact"
                                className="inline-flex items-center gap-10 bg-white text-gray-950 px-16 py-8 rounded-[2.5rem] font-black text-2xl hover:bg-primary hover:text-white transition-all duration-700 group shadow-[0_40px_80px_-20px_rgba(255,255,255,0.2)] hover:scale-[1.05] active:scale-[0.98]"
                            >
                                <span className="tracking-tighter">{ctaContent.buttonText}</span>
                                <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-500 shadow-inner">
                                    <ArrowRight size={32} />
                                </div>
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-[radial-gradient(circle,rgba(37,99,235,0.03)_0%,transparent_70%)] -z-10 pointer-events-none" />
        </section>
    );
};

export default CTA;
