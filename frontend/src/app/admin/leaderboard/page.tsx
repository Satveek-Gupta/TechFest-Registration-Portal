"use client";

import React, { useEffect, useState } from "react";
import { TechEventApi } from "@/lib/api";
import { Leaderboard } from "@/components/Leaderboard";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function LeaderboardPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        TechEventApi.getLeaderboard()
            .then(res => setData(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="max-w-5xl mx-auto py-12 px-4 animate-fade-in-up">
            <div className="flex justify-between items-center mb-10">
                <Link href="/admin" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-semibold">
                    <ArrowLeft size={18} /> Dashboard
                </Link>
                <div className="inline-block px-4 py-1.5 bg-yellow-500/10 rounded-full border border-yellow-500/30 text-yellow-500 text-xs font-bold uppercase tracking-widest shadow-inner">
                    Live Updates
                </div>
            </div>

            <div className="text-center mb-12">
                <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-400 via-amber-500 to-red-500 bg-clip-text text-transparent mb-4">
                    Global Leaderboard
                </h1>
                <p className="text-slate-400 text-lg">Top 50 competitors ascending to glory.</p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-amber-500 w-12 h-12" /></div>
            ) : (
                <Leaderboard data={data} />
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
      `}} />
        </div>
    );
}
