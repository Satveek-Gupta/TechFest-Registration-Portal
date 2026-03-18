"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, PlusCircle, Trophy, BarChart3, Settings, UploadCloud } from "lucide-react";

export default function AdminDashboard() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back Home
            </Link>

            <div className="mb-12 flex items-center justify-between border-b border-slate-700/50 pb-6">
                <div>
                    <h1 className="text-4xl text-slate-100 font-black flex items-center gap-3">
                        <Settings className="text-violet-400" size={36} /> Control Panel
                    </h1>
                    <p className="text-slate-400 mt-2 text-lg">Manage events, track results, and oversee the leaderboard.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/admin/events" className="group">
                    <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all shadow-lg hover:-translate-y-1 h-full flex flex-col justify-between">
                        <div>
                            <PlusCircle className="text-cyan-400 mb-4 w-10 h-10 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-slate-200 mb-2">Event Manager</h2>
                            <p className="text-slate-400 text-sm">Create new contests or update event statuses.</p>
                        </div>
                    </div>
                </Link>

                <Link href="/admin/results" className="group">
                    <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 hover:border-violet-500/50 transition-all shadow-lg hover:-translate-y-1 h-full flex flex-col justify-between">
                        <div>
                            <BarChart3 className="text-violet-400 mb-4 w-10 h-10 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-slate-200 mb-2">Record Results</h2>
                            <p className="text-slate-400 text-sm">Award XP and positions to competitors.</p>
                        </div>
                    </div>
                </Link>

                <Link href="/admin/leaderboard" className="group">
                    <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 hover:border-yellow-500/50 transition-all shadow-lg hover:-translate-y-1 h-full flex flex-col justify-between">
                        <div>
                            <Trophy className="text-yellow-400 mb-4 w-10 h-10 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-slate-200 mb-2">Live Leaderboard</h2>
                            <p className="text-slate-400 text-sm">View point distributions and top rankings.</p>
                        </div>
                    </div>
                </Link>

                <Link href="/admin/import" className="group">
                    <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-all shadow-lg hover:-translate-y-1 h-full flex flex-col justify-between">
                        <div>
                            <UploadCloud className="text-emerald-400 mb-4 w-10 h-10 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-slate-200 mb-2">Bulk Ingest</h2>
                            <p className="text-slate-400 text-sm">Upload CSV databanks to mass-generate profiles.</p>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
}
