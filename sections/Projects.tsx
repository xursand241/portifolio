"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github, Code2, Layers, Laptop } from "lucide-react";

/** 
 * Sample Project Data
 */
import { projects } from "@/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Projects = () => {
    const [filter, setFilter] = React.useState("All");
    const categories = ["All", ...Array.from(new Set(projects.map(p => p.category.split(" / ")[0])))];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(p => p.category.includes(filter));

    return (
        <section id="projects" className="section-padding bg-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 left-0 w-full h-full bg-gray-50/20 -z-10" />

            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-6 block"
                        >
                            Artisanal Engineering
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-outfit font-black text-gray-900 leading-[0.8] tracking-tighter"
                        >
                            Digital Artifacts & <br />
                            <span className="text-gradient">Case Studies.</span>
                        </motion.h2>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-4 p-2 bg-gray-50 rounded-[2.5rem] border border-gray-100">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={cn(
                                    "px-10 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-500",
                                    filter === cat
                                        ? "bg-white text-primary shadow-xl shadow-primary/5 border border-gray-100 scale-105"
                                        : "text-gray-400 hover:text-gray-900"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                                className="group relative bg-white rounded-[3.5rem] overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100 hover:border-primary/20 transition-all duration-700 hover:shadow-primary/5"
                            >
                                <div className="aspect-[16/11] relative overflow-hidden group">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-[2000ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
                                    />
                                    {/* Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-center justify-center p-12">
                                        <div className="flex gap-6">
                                            <Link href={project.demo} target="_blank" className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-gray-900 hover:bg-primary hover:text-white transition-all transform scale-50 group-hover:scale-100 duration-500 delay-100 shadow-2xl hover:rotate-[360deg]">
                                                <ExternalLink size={28} />
                                            </Link>
                                            <Link href={project.github} target="_blank" className="w-20 h-20 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition-all transform scale-50 group-hover:scale-100 duration-500 delay-200 shadow-2xl">
                                                <Github size={28} />
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Category Tag (Static) */}
                                    <div className="absolute top-10 left-10 z-20">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white bg-gray-900/40 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-12 lg:p-16">
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-[10px] font-black uppercase tracking-wider text-primary border border-primary/20 px-4 py-1.5 rounded-full bg-primary/5">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-4xl font-black font-outfit text-gray-900 mb-6 group-hover:text-primary transition-colors tracking-tighter leading-none">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-500 font-medium leading-relaxed mb-10 text-lg tracking-tight">
                                        {project.description}
                                    </p>

                                    <Link href={project.demo} target="_blank" className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-gray-400 group-hover:text-primary transition-all duration-500">
                                        Inspect Blueprint <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform duration-500" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="mt-32 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link
                            href="https://github.com"
                            target="_blank"
                            className="inline-flex items-center gap-6 font-black text-gray-400 hover:text-gray-900 transition-all duration-500 py-6 px-12 border border-gray-100 rounded-full hover:bg-gray-50 hover:border-gray-200"
                        >
                            <span className="text-sm tracking-widest uppercase">Explore Full Repository</span> <Github size={20} />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
