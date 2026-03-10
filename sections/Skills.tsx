"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Code,
    Database,
    Cpu,
    Wrench,
    CheckCircle2,
    Zap,
    Smartphone,
    LineChart
} from "lucide-react";

import { skillCategories } from "@/constants";
import { cn } from "@/lib/utils";

const Skills = () => {
    return (
        <section id="skills" className="section-padding bg-gray-50/10">
            <div className="container mx-auto">
                <div className="text-center mb-32">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-6 block"
                    >
                        Mastery & Competence
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl font-outfit font-black text-gray-900 mb-8 tracking-tighter leading-[0.9]"
                    >
                        Forging the Digital <br />
                        <span className="text-gradient">Core.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 max-w-2xl mx-auto text-xl font-medium leading-relaxed tracking-tight"
                    >
                        A curated selection of industrial-grade technologies used to build scalable, high-performance platforms.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="glass p-12 rounded-[3.5rem] card-hover border border-white/60 shadow-2xl relative group overflow-hidden"
                        >
                            {/* Decorative element */}
                            <div className="absolute top-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-colors" />

                            <div className="flex flex-col gap-8 mb-12">
                                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-primary shadow-sm border border-gray-50 group-hover:scale-110 group-hover:shadow-xl transition-all duration-500">
                                    {category.icon}
                                </div>
                                <h3 className="text-3xl font-black font-outfit text-gray-900 tracking-tight leading-none">{category.title}</h3>
                            </div>

                            <div className="space-y-10">
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className="space-y-4">
                                        <div className="flex justify-between items-center px-1">
                                            <span className="text-sm font-black text-gray-800 tracking-tight">{skill.name}</span>
                                            <span className="text-[10px] font-black text-primary bg-primary/5 px-3 py-1 rounded-full uppercase tracking-widest">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-gray-100/50 rounded-full overflow-hidden border border-gray-50 shadow-inner">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                                className="h-full bg-primary rounded-full relative"
                                            >
                                                <div className="absolute top-0 right-0 w-8 h-full bg-white/30 blur-[4px]" />
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
                                            </motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
