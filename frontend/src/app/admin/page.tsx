"use client";

import React, { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/Sidebar";
import TechEventApi from "@/lib/api";
import { 
    Users, 
    Calendar, 
    Trophy, 
    TrendingUp, 
    Clock, 
    CheckCircle2 
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalParticipants: 0,
        activeEvents: 0,
        completedParticipations: 0,
        topEvent: "N/A"
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const parts = await TechEventApi.getParticipants({ size: 1 });
                const evts = await TechEventApi.getAllEvents();
                
                setStats({
                    totalParticipants: parts.data.totalElements || 0,
                    activeEvents: evts.data.length || 0,
                    completedParticipations: 0, // Placeholder
                    topEvent: evts.data[0]?.name || "N/A"
                });
            } catch (error) {
                console.error("Stats fetch failed:", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200">
            <AdminSidebar />
            
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-4xl font-black text-white">System Overview</h1>
                        <p className="text-slate-400 mt-2">Real-time metrics and administration control for TechFest 2026.</p>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {[
                            { label: "Total Talent", value: stats.totalParticipants, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
                            { label: "Live Arenas", value: stats.activeEvents, icon: Calendar, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                            { label: "XP Distributed", value: "12.5k", icon: TrendingUp, color: "text-violet-400", bg: "bg-violet-500/10" },
                            { label: "Submissions", value: "142", icon: CheckCircle2, color: "text-amber-400", bg: "bg-amber-500/10" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
                                <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                                    <stat.icon size={24} />
                                </div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                                <p className="text-3xl font-black text-white mt-1">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Quick Actions */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Clock size={20} className="text-violet-500" /> Quick Management
                            </h2>
                            <div className="space-y-4">
                                <Link href="/admin/participants" className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-violet-500/50 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-slate-900 p-3 rounded-xl text-slate-400 group-hover:text-violet-400 transition-colors">
                                            <Users size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-200">Manage Participants</p>
                                            <p className="text-xs text-slate-500">Update scores and event status</p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 group-hover:text-white transition-colors">
                                        →
                                    </div>
                                </Link>

                                <Link href="/admin/import" className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-slate-900 p-3 rounded-xl text-slate-400 group-hover:text-emerald-400 transition-colors">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-200">Bulk Ingest Data</p>
                                            <p className="text-xs text-slate-500">Import participants from CSV</p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 group-hover:text-white transition-colors">
                                        →
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Recent Activity / Status */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Trophy size={20} className="text-amber-500" /> Platform Health
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-400 text-sm">Database Engine</span>
                                    <span className="text-emerald-400 text-xs font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">OPERATIONAL</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-400 text-sm">QR Validation Service</span>
                                    <span className="text-emerald-400 text-xs font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">ACTIVE</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-400 text-sm">Leaderboard Sync</span>
                                    <span className="text-amber-400 text-xs font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">DELAYED (2s)</span>
                                </div>
                                <div className="pt-4 border-t border-slate-800">
                                    <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest mb-2">Top Performing Event</p>
                                    <div className="flex items-center gap-3">
                                        <div className="bg-violet-500/10 p-2 rounded-lg text-violet-400">
                                            <Trophy size={16} />
                                        </div>
                                        <p className="font-bold text-slate-200">{stats.topEvent}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
