"use client";

import React from "react";
import { motion } from "framer-motion";
import { services } from "@/constants";

const Services = () => {
    return (
        <section id="services" className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-12">
                    <div className="max-w-3xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-8 block"
                        >
                            Specialized Expertise
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-outfit font-black text-gray-900 tracking-tighter leading-[0.8]"
                        >
                            Architectural Mastery for <br />
                            <span className="text-gradient drop-shadow-sm">Modern Ecosystems.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 max-w-sm text-xl font-medium leading-relaxed tracking-tight"
                    >
                        I don't just write code; I design scalable, high-performance digital foundations that drive business impact and user delight.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                    {services.map((service, idx) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="group p-12 lg:p-16 rounded-[4rem] bg-gray-50/30 border border-gray-100 hover:bg-white hover:border-white hover:shadow-[0_80px_120px_-30px_rgba(0,0,0,0.08)] transition-all duration-700 relative overflow-hidden"
                        >
                            {/* Animated Icon Backdrop */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-all duration-700" />

                            <div className="relative z-10">
                                <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-primary shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] mb-12 group-hover:scale-110 group-hover:rotate-[10deg] group-hover:shadow-[0_25px_50px_-12px_rgba(37,99,235,0.2)] transition-all duration-700">
                                    {service.icon}
                                </div>
                                <h3 className="text-4xl font-black font-outfit text-gray-900 mb-8 tracking-tighter leading-none">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 text-xl leading-relaxed mb-12 font-medium tracking-tight">
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-3">
                                    {service.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 bg-white px-4 py-2.5 rounded-full border border-gray-100 shadow-sm group-hover:text-primary group-hover:border-primary/20 transition-all duration-500">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            {/* Background Texture */}
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[140px] -z-10" />
        </section>
    );
};

export default Services;
