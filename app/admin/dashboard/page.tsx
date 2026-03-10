"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Plus,
    Briefcase,
    CheckSquare,
    Eye,
    MessageSquare,
    TrendingUp,
    Settings,
    ArrowRight
} from "lucide-react";

export default function DashboardOverview() {
    const stats = [
        { title: "Total Projects", value: "12", icon: <Briefcase size={24} />, color: "bg-blue-500" },
        { title: "Skills Listed", value: "18", icon: <CheckSquare size={24} />, color: "bg-green-500" },
        { title: "Page Views", value: "1.2k", icon: <Eye size={24} />, color: "bg-orange-500" },
        { title: "New Messages", value: "3", icon: <MessageSquare size={24} />, color: "bg-purple-500" },
    ];

    const quickActions = [
        { name: "Add New Project", icon: <Plus size={20} />, color: "bg-primary" },
        { name: "Update Resume", icon: <CheckSquare size={20} />, color: "bg-green-600" },
        { name: "Check Messages", icon: <MessageSquare size={20} />, color: "bg-orange-600" },
        { name: "Site Config", icon: <Settings size={20} />, color: "bg-purple-600" },
    ];

    return (
        <div className="space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-bold text-gray-900 mb-2">Welcome Back, Admin</h1>
                    <p className="text-gray-500">Here's what's happening on your portfolio today.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-primary flex items-center gap-2 py-3 px-6 shadow-xl shadow-blue-200">
                        <Plus size={20} /> View Live Site
                    </button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-hover hover:shadow-xl hover:shadow-gray-200/50"
                    >
                        <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gray-200`}>
                            {stat.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">{stat.title}</span>
                            <span className="text-3xl font-outfit font-bold text-gray-900">{stat.value}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Feed / Chart Placeholder */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm min-h-[400px]">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-outfit font-bold text-gray-900 flex items-center gap-3">
                                <TrendingUp className="text-primary" /> Traffic Analysis
                            </h2>
                            <select className="text-sm font-bold text-gray-500 focus:outline-none cursor-pointer">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        {/* Chart Placeholder */}
                        <div className="w-full aspect-[2/1] bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
                            <span className="text-gray-400 font-bold mb-2">Analytics Chart Data Placeholder</span>
                            <p className="text-xs text-gray-300">Integrate Recharts/Chart.js here for real-time traffic view.</p>
                        </div>
                    </div>
                </div>

                {/* Quick Actions Sidebar */}
                <div className="space-y-8 lg:col-span-1">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm h-full">
                        <h3 className="text-xl font-outfit font-bold text-gray-900 mb-8">Quick Actions</h3>
                        <div className="space-y-4">
                            {quickActions.map((action) => (
                                <button
                                    key={action.name}
                                    className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg hover:shadow-gray-200 border border-transparent hover:border-gray-100 transition-all duration-300 group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 ${action.color} text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            {action.icon}
                                        </div>
                                        <span className="font-bold text-gray-700 text-sm">{action.name}</span>
                                    </div>
                                    <ArrowRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
