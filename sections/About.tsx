"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { aboutContent } from "@/constants";

const About = () => {
    return (
        <section id="about" className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-1 relative group lg:w-1/2"
                    >
                        <div className="relative z-10 w-full aspect-[4/5] max-w-lg mx-auto overflow-hidden rounded-[4rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border-[16px] border-white ring-1 ring-gray-100/50">
                            <Image
                                src={aboutContent.image}
                                alt="Professional Portfolio"
                                fill
                                className="object-cover transition-transform duration-[2000ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
                            />
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
                        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[120px] -z-10" />

                        {/* Floating Experience Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="absolute -bottom-10 -left-10 xl:left-[-40px] z-20 glass p-8 rounded-[2.5rem] shadow-2xl border border-white/60 float"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/30">
                                    <span className="text-2xl font-black">5+</span>
                                </div>
                                <div>
                                    <span className="text-xl font-black text-gray-900 block leading-tight">Years OF</span>
                                    <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Excellence</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-1 lg:w-1/2"
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-8 block"
                        >
                            {aboutContent.badge}
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-outfit font-black text-gray-900 mb-12 leading-[0.8] tracking-tighter"
                        >
                            {aboutContent.title} <br />
                            <span className="text-gradient drop-shadow-sm">{aboutContent.titleAccent}</span>
                        </motion.h2>

                        <div className="space-y-10 text-gray-500 leading-relaxed text-xl font-medium tracking-tight">
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                {aboutContent.description1}
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                {aboutContent.description2}
                            </motion.p>
                        </div>

                        {/* Professional Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="grid grid-cols-3 gap-12 mt-20 p-10 bg-gray-50/50 rounded-[3rem] border border-gray-100"
                        >
                            {aboutContent.stats.map((stat) => (
                                <div key={stat.label} className="group">
                                    <span className="text-4xl md:text-5xl font-black font-outfit text-gray-900 block mb-2 group-hover:text-primary transition-colors">{stat.value}</span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 leading-none">{stat.label}</span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="mt-20"
                        >
                            <Link href="#contact" className="inline-flex items-center gap-8 group font-black text-gray-900 hover:text-primary transition-all duration-500">
                                <span className="text-xl tracking-tighter">Discover My Methodology</span>
                                <span className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary group-hover:scale-110 transition-all duration-500 shadow-xl group-hover:shadow-primary/30">
                                    <ArrowRight size={28} />
                                </span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
