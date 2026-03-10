"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    ExternalLink,
    Github,
    Image as ImageIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { projects as initialProjects } from "@/constants";

export default function AdminProjects() {
    const [projects, setProjects] = useState(initialProjects);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-outfit font-bold text-gray-900 mb-2">Manage Projects</h1>
                    <p className="text-gray-500">Add, edit, or remove projects from your portfolio showcase.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-primary flex items-center gap-2 py-3 shadow-lg shadow-blue-200"
                >
                    <Plus size={20} /> Add New Project
                </button>
            </header>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="relative w-full md:w-96">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Search size={18} />
                    </span>
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:border-primary focus:outline-none transition-all"
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 font-bold text-sm hover:bg-gray-50 transition-all">
                        <Filter size={18} /> Filters
                    </button>
                </div>
            </div>

            {/* Projects Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Project Name</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Date Created</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                                            <ImageIcon size={20} />
                                        </div>
                                        <span className="font-bold text-gray-900">{project.title}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-sm text-gray-600 font-medium px-3 py-1 bg-gray-100 rounded-full">
                                        {project.category}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`text-xs font-bold uppercase tracking-widest ${project.status === 'Published' ? 'text-green-600' : 'text-orange-500'
                                        }`}>
                                        {project.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-sm text-gray-500">
                                    {project.date}
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                                            <Edit2 size={18} />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Project Modal Placeholder */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10 border border-gray-100"
                        >
                            <h2 className="text-3xl font-outfit font-bold text-gray-900 mb-8 mt-4">Add New Project</h2>
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Project Title</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:border-primary focus:outline-none" placeholder="e.g. EcoSmart SaaS" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Category</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:border-primary focus:outline-none" placeholder="e.g. AI / Automation" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
                                    <textarea rows={4} className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:border-primary focus:outline-none resize-none" placeholder="Tell us about the project..." />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2 font-bold text-gray-700">Project Image</div>
                                    <div className="w-full h-32 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                                        <Plus size={24} />
                                        <span className="text-xs font-bold uppercase tracking-widest">Upload Image</span>
                                    </div>
                                </div>
                                <div className="flex gap-4 pt-6">
                                    <button
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-4 text-gray-500 font-bold hover:bg-gray-50 rounded-2xl transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button className="flex-[2] btn-primary py-4 text-lg">
                                        Create Project
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
