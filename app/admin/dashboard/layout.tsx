"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    Briefcase,
    Settings,
    LogOut,
    FileText,
    CheckSquare,
    Menu,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            const auth = localStorage.getItem("isAdminAuthenticated");
            if (auth !== "true" && window.location.pathname !== "/admin/login") {
                router.push("/admin/login");
            } else {
                setIsAuthenticated(true);
                setIsLoading(false);
            }
        };
        checkAuth();
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("isAdminAuthenticated");
        router.push("/admin/login");
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const menuItems = [
        { name: "Overview", icon: <LayoutDashboard size={20} />, href: "/admin/dashboard" },
        { name: "Projects", icon: <Briefcase size={20} />, href: "/admin/dashboard/projects" },
        { name: "Skills", icon: <CheckSquare size={20} />, href: "/admin/dashboard/skills" },
        { name: "Resume", icon: <FileText size={20} />, href: "/admin/dashboard/resume" },
        { name: "Settings", icon: <Settings size={20} />, href: "/admin/dashboard/settings" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.aside
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        className="w-72 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 z-40 lg:relative lg:translate-x-0"
                    >
                        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                            <Link href="/admin/dashboard" className="text-xl font-outfit font-bold text-primary tracking-tight">
                                ADMIN<span className="text-gray-900">PANEL</span>
                            </Link>
                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="lg:hidden text-gray-400 hover:text-gray-900"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center gap-4 px-6 py-4 rounded-2xl text-gray-500 hover:bg-primary/5 hover:text-primary transition-all duration-300 group"
                                >
                                    <span className="group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </span>
                                    <span className="font-semibold text-sm">{item.name}</span>
                                </Link>
                            ))}
                        </nav>

                        <div className="p-8 border-t border-gray-50">
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-50 w-full transition-all duration-300"
                            >
                                <LogOut size={20} />
                                <span className="font-semibold text-sm">Logout</span>
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="h-20 bg-white border-b border-gray-50 flex items-center justify-between px-10 sticky top-0 z-30">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className={`lg:hidden text-gray-500 hover:text-gray-900 ${isSidebarOpen ? "hidden" : "block"}`}
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="text-xl font-outfit font-bold text-gray-900 capitalize">
                            Dashboard
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex flex-col text-right">
                            <span className="text-sm font-bold text-gray-900">Admin Developer</span>
                            <span className="text-xs text-gray-400">admin@devportfolio.com</span>
                        </div>
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-bold">
                            AD
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="p-10 flex-1 overflow-y-auto max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
