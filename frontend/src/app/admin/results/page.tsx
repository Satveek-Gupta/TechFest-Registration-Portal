"use client";

import React, { useState } from "react";
import { TechEventApi } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminResults() {
    const [partId, setPartId] = useState("");
    const [position, setPosition] = useState("");
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await TechEventApi.recordResult({
                participationId: Number(partId),
                position: position ? Number(position) : 4, // 4=Participant
                notes
            });
            setSuccess("Result explicitly logged and XP awarded! 🎉");
            setPartId("");
            setPosition("");
            setNotes("");
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to record result.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto py-12 px-4">
            <Link href="/admin" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors font-semibold">
                <ArrowLeft size={18} /> Admin Panel
            </Link>

            <h1 className="text-4xl text-slate-100 font-black mb-8 border-b border-slate-700 pb-4">Log Results & XP</h1>

            <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl p-8 relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Save size={100} />
                </div>

                {error && <div className="text-red-400 mb-6 font-semibold bg-red-500/10 p-4 rounded-lg">{error}</div>}
                {success && <div className="text-emerald-400 mb-6 font-bold bg-emerald-500/10 p-4 rounded-lg">{success}</div>}

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 ml-1">Participation ID</label>
                        <input required type="number" value={partId} onChange={e => setPartId(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 outline-none focus:border-violet-500" placeholder="e.g. 5" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 ml-1">Rank/Position (1, 2, 3)</label>
                        <input type="number" min="1" max="100" value={position} onChange={e => setPosition(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 outline-none focus:border-cyan-500" placeholder="Leave blank for simple participation XP" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 ml-1">Notes (Optional)</label>
                        <textarea value={notes} onChange={e => setNotes(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 outline-none focus:border-violet-500 h-24" placeholder="Excellent code quality..." />
                    </div>

                    <button type="submit" disabled={loading} className="w-full py-4 mt-4 bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-extrabold rounded-xl shadow-lg hover:-translate-y-0.5 transition-all">
                        {loading ? 'Processing XP...' : 'Award Results'}
                    </button>
                </form>
            </div>
        </div>
    );
}
