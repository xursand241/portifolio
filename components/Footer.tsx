"use client";

import React from "react";
import Link from "next/link";
import {
    Github,
    Linkedin,
    Twitter,
    Instagram,
    ArrowUpRight
} from "lucide-react";

import { siteConfig, navLinks, socials } from "@/constants";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-950 pt-40 pb-20 text-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.08),transparent_50%)]" />

            <div className="container mx-auto relative z-10 px-10">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-24 pb-24 border-b border-white/5">
                    {/* Brand Section */}
                    <div className="lg:w-2/5">
                        <Link
                            href="/"
                            className="text-3xl font-black font-outfit text-white tracking-tighter group flex items-center gap-4 mb-12"
                        >
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-xl shadow-primary/20">
                                <span className="text-2xl font-black">A</span>
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-2xl font-black">{siteConfig.name}</span>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">{siteConfig.title.split(' ')[0]}</span>
                            </div>
                        </Link>

                        <p className="text-gray-400 max-w-sm mb-16 text-xl leading-relaxed font-medium tracking-tight">
                            {siteConfig.description}
                        </p>

                        <div className="flex gap-6">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-16 h-16 rounded-[1.5rem] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-500 shadow-2xl group"
                                    aria-label={social.name}
                                >
                                    <div className="group-hover:scale-110 group-hover:rotate-6 transition-transform">
                                        {social.icon}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:w-1/4">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-12">Core Directories</h4>
                        <ul className="grid grid-cols-1 gap-y-6">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-all duration-500 flex items-center gap-4 group text-xl font-black tracking-tighter"
                                    >
                                        <span className="w-0 h-[2px] bg-primary group-hover:w-6 transition-all duration-500 rounded-full" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Local Info */}
                    <div className="lg:w-1/4">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-12">Transmission Nodes</h4>
                        <div className="space-y-12">
                            <div className="group">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">Direct Email</p>
                                <a href={`mailto:${siteConfig.email}`} className="text-white hover:text-primary transition-all duration-500 text-2xl font-black tracking-tighter leading-none block">
                                    {siteConfig.email}
                                </a>
                            </div>
                            <div className="group">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">Base Coordinate</p>
                                <p className="text-white text-2xl font-black tracking-tighter leading-none">
                                    {siteConfig.location}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-16 flex flex-col md:flex-row justify-between items-center gap-10">
                    <p className="text-gray-500 text-sm font-black tracking-tight">
                        © {currentYear} {siteConfig.name}. Developed with <span className="text-primary tracking-widest uppercase text-[10px]">Architectural Precision</span>.
                    </p>
                    <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Protocol</Link>
                        <Link href="#" className="hover:text-white transition-colors">Service Terms</Link>
                    </div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] -z-0 translate-x-1/2 -translate-y-1/2 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] -z-0 -translate-x-1/2 translate-y-1/2" />
        </footer>
    );
};

export default Footer;
