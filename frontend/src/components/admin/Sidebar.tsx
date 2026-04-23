"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    Users, 
    Calendar, 
    Trophy, 
    LayoutDashboard, 
    UploadCloud,
    Settings,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Participants", href: "/admin/participants", icon: Users },
    { name: "Events", href: "/admin/events", icon: Calendar },
    { name: "Leaderboard", href: "/admin/leaderboard", icon: Trophy },
    { name: "Import", href: "/admin/import", icon: UploadCloud },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 bg-slate-900/50 border-r border-slate-800 flex flex-col h-screen sticky top-0 backdrop-blur-xl">
            <div className="p-6 border-b border-slate-800">
                <Link href="/admin" className="flex items-center gap-3 group">
                    <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-2 rounded-lg shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform">
                        <Settings size={20} className="text-white" />
                    </div>
                    <span className="font-black text-xl text-slate-100 tracking-tight">TECH<span className="text-violet-400">FEST</span></span>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-4 mb-4">Core Management</p>
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                                isActive 
                                    ? "bg-violet-500/10 text-violet-400 border border-violet-500/20 shadow-lg shadow-violet-500/5" 
                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon size={20} className={cn("transition-colors", isActive ? "text-violet-400" : "group-hover:text-slate-200")} />
                                <span className="font-semibold text-sm">{item.name}</span>
                            </div>
                            {isActive && <ChevronRight size={14} className="text-violet-400" />}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                    <p className="text-xs text-slate-500 mb-1">Authenticated as</p>
                    <p className="text-sm font-bold text-slate-200">System Admin</p>
                </div>
            </div>
        </div>
    );
}
