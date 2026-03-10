"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";

const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        try {
            console.log("Form Data:", data);
            await new Promise((resolve) => setTimeout(resolve, 2000));
            setIsSuccess(true);
            reset();
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (error) {
            console.error("Submission Error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-24 lg:gap-32">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:w-2/5"
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-outfit font-black uppercase tracking-[0.4em] text-[10px] mb-8 block"
                        >
                            Initiate Communication
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-outfit font-black text-gray-900 mb-12 leading-[0.8] tracking-tighter"
                        >
                            Let's Start Your <br />
                            <span className="text-gradient drop-shadow-sm">Next Chapter.</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 mb-20 text-xl leading-relaxed font-medium tracking-tight"
                        >
                            Whether you have a specific system architecture in mind or just want to explore possibilities,
                            I'm always ready to architect excellence.
                        </motion.p>

                        <div className="space-y-12">
                            {[
                                { icon: Mail, label: "Quantum Mail", value: "hello@antigravity.dev" },
                                { icon: MapPin, label: "Base Coordinate", value: "Silicon Valley, CA" },
                                { icon: CheckCircle, label: "Deployment", value: "Available for Projects" }
                            ].map((item, idx) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + idx * 0.1 }}
                                    className="flex items-center gap-10 group cursor-default"
                                >
                                    <div className="w-20 h-20 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:rotate-[10deg]">
                                        <item.icon size={32} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">{item.label}</p>
                                        <h4 className="text-2xl font-black font-outfit text-gray-900 tracking-tight">{item.value}</h4>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:w-3/5 glass p-12 md:p-20 rounded-[4rem] border border-white/60 shadow-2xl relative overflow-hidden"
                    >
                        {/* Shimmer Effect */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                        {isSuccess && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl rounded-[4rem] text-center p-16"
                            >
                                <div className="w-28 h-28 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-10 shadow-inner">
                                    <CheckCircle size={56} />
                                </div>
                                <h3 className="text-5xl font-black font-outfit text-gray-900 mb-6 tracking-tighter">Transmission Successful!</h3>
                                <p className="text-gray-500 text-xl font-medium max-w-sm tracking-tight leading-relaxed">
                                    Your message has been encoded and sent. I'll reach out once the data is processed.
                                </p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="mt-12 btn-primary !px-16 py-6"
                                >
                                    New Connection
                                </button>
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label htmlFor="name" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] ml-6">Full Identity</label>
                                    <input
                                        {...register("name")}
                                        type="text"
                                        id="name"
                                        placeholder="Cipher Name"
                                        className={`w-full bg-white px-10 py-6 rounded-[2rem] border-2 focus:outline-none transition-all font-black text-lg tracking-tight ${errors.name ? "border-red-500/20 focus:border-red-500" : "border-gray-50 focus:border-primary shadow-sm"
                                            }`}
                                    />
                                    {errors.name && <p className="text-xs text-red-500 font-bold ml-6 mt-2">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-4">
                                    <label htmlFor="email" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] ml-6">Digital Address</label>
                                    <input
                                        {...register("email")}
                                        type="email"
                                        id="email"
                                        placeholder="email@dimension.com"
                                        className={`w-full bg-white px-10 py-6 rounded-[2rem] border-2 focus:outline-none transition-all font-black text-lg tracking-tight ${errors.email ? "border-red-500/20 focus:border-red-500" : "border-gray-50 focus:border-primary shadow-sm"
                                            }`}
                                    />
                                    {errors.email && <p className="text-xs text-red-500 font-bold ml-6 mt-2">{errors.email.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label htmlFor="message" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] ml-6">Encoded Message</label>
                                <textarea
                                    {...register("message")}
                                    id="message"
                                    rows={5}
                                    placeholder="Brief me on your vision..."
                                    className={`w-full bg-white px-10 py-6 rounded-[2rem] border-2 focus:outline-none transition-all font-black text-lg tracking-tight resize-none ${errors.message ? "border-red-500/20 focus:border-red-500" : "border-gray-50 focus:border-primary shadow-sm"
                                        }`}
                                />
                                {errors.message && <p className="text-xs text-red-500 font-bold ml-6 mt-2">{errors.message.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`btn-primary w-full flex items-center justify-center gap-6 py-8 text-2xl shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                    }`}
                            >
                                <span className="font-black tracking-tighter">
                                    {isSubmitting ? "Synchronizing..." : "Initiate Connection"}
                                </span>
                                {!isSubmitting && <Send size={28} className="translate-y-[-2px]" />}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gray-50/5 -z-10 translate-x-1/2 -skew-x-12" />
        </section>
    );
};

export default Contact;
