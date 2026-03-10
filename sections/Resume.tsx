"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Calendar, Briefcase, Award, GraduationCap } from "lucide-react";

/**
 * Sample Timeline Data
 */
import { experience, education } from "@/constants";
import { cn } from "@/lib/utils";

const Resume = () => {
    return (
        <section id="resume" className="section-padding bg-gray-50/10 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center mb-32">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-6 block"
                    >
                        Professional Lineage
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl font-outfit font-black text-gray-900 mb-12 tracking-tighter leading-[0.8]"
                    >
                        Journey & <span className="text-gradient">Experience.</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16"
                    >
                        <a href="/resume.pdf" download className="btn-secondary !px-12 group inline-flex items-center gap-4 py-6 shadow-2xl">
                            <span className="text-lg font-black tracking-tighter">Download Technical Schema</span> <Download size={22} className="group-hover:translate-y-2 transition-transform duration-500" />
                        </a>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32">
                    {/* Experience Column */}
                    <div>
                        <div className="flex items-center gap-6 mb-16">
                            <div className="w-16 h-16 bg-primary rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-primary/20">
                                <Briefcase size={28} />
                            </div>
                            <h3 className="text-4xl font-black font-outfit text-gray-900 tracking-tight">Experience</h3>
                        </div>

                        <div className="space-y-16 relative before:absolute before:left-8 before:top-0 before:h-full before:w-[2px] before:bg-gray-100/50">
                            {experience.map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative pl-24 group"
                                >
                                    <div className="absolute left-[26px] top-8 w-[12px] h-[12px] rounded-full bg-white border-2 border-gray-300 z-10 group-hover:bg-primary group-hover:border-primary group-hover:scale-150 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-500" />
                                    <div className="glass p-10 rounded-[3rem] border border-white/60 shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700 hover:border-white group-hover:translate-x-4">
                                        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 mb-8">
                                            <h4 className="text-2xl font-black font-outfit text-gray-900 leading-none">{item.title}</h4>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10">{item.period}</span>
                                        </div>
                                        <p className="text-xs font-black text-gray-400 mb-6 tracking-[0.3em] uppercase">{item.company}</p>
                                        <p className="text-gray-500 leading-relaxed font-medium text-lg tracking-tight">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <div className="flex items-center gap-6 mb-16">
                            <div className="w-16 h-16 bg-primary rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-primary/20">
                                <GraduationCap size={28} />
                            </div>
                            <h3 className="text-4xl font-black font-outfit text-gray-900 tracking-tight">Education</h3>
                        </div>

                        <div className="space-y-16 relative before:absolute before:left-8 before:top-0 before:h-full before:w-[2px] before:bg-gray-100/50">
                            {education.map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative pl-24 group"
                                >
                                    <div className="absolute left-[26px] top-8 w-[12px] h-[12px] rounded-full bg-white border-2 border-gray-300 z-10 group-hover:bg-primary group-hover:border-primary group-hover:scale-150 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-500" />
                                    <div className="glass p-10 rounded-[3rem] border border-white/60 shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700 hover:border-white group-hover:-translate-x-4">
                                        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 mb-8">
                                            <h4 className="text-2xl font-black font-outfit text-gray-900 leading-none">{item.title}</h4>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10">{item.period}</span>
                                        </div>
                                        <p className="text-xs font-black text-gray-400 mb-6 tracking-[0.3em] uppercase">{item.school}</p>
                                        <p className="text-gray-500 leading-relaxed font-medium text-lg tracking-tight">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Background Decor */}
            <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse" />
        </section>
    );
};

export default Resume;
