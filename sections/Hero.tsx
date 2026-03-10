"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

import Link from "next/link";

import { heroContent } from "@/constants";

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Video Background Layer */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-30 grayscale-[0.2] contrast-[1.1]"
                >
                    <source
                        src={heroContent.videoUrl}
                        type="video/mp4"
                    />
                </video>
                {/* Soft radial overlay for focus */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_white_100%)] opacity-40" />
            </div>

            {/* Hero Content */}
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.2,
                            },
                        },
                    }}
                    className="float"
                >
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-primary font-outfit font-black tracking-[0.4em] uppercase text-[10px] md:text-sm mb-12"
                    >
                        {heroContent.badge}
                    </motion.h2>

                    <motion.h1
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-7xl md:text-9xl lg:text-[12rem] font-outfit font-black text-gray-900 mb-12 leading-[0.8] tracking-tighter"
                    >
                        {heroContent.title} <br />
                        <span className="text-gradient drop-shadow-sm">{heroContent.titleAccent}</span> <br />
                        {heroContent.titleBottom}
                    </motion.h1>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-lg md:text-3xl text-gray-500 max-w-3xl mx-auto mb-16 leading-relaxed font-medium tracking-tight"
                    >
                        {heroContent.description}
                    </motion.p>

                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-8"
                    >
                        <Link
                            href="#projects"
                            className="btn-primary group"
                        >
                            Explore Artifacts <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-500" />
                        </Link>
                        <Link
                            href="#contact"
                            className="btn-secondary"
                        >
                            Initiate Connection
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Modern Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 float"
            >
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Descent</span>
                <div className="w-[2px] h-16 bg-gradient-to-b from-primary to-transparent rounded-full shadow-sm" />
            </motion.div>
        </section>
    );
};

export default Hero;
