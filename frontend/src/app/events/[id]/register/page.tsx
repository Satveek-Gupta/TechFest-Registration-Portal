"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { TechEventApi } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft, Code2, ShieldAlert } from "lucide-react";

export default function EventRegister() {
    const router = useRouter();
    const params = useParams();
    const eventId = params.id as string;

    const [email, setEmail] = useState("");
    const [teamCode, setTeamCode] = useState("");
    const [mode, setMode] = useState<"INDIVIDUAL" | "TEAM">("INDIVIDUAL");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [token, setToken] = useState("");

    useEffect(() => {
        const storedToken = localStorage.getItem("techfest_user_token");
        if (storedToken) {
            setToken(storedToken);
            TechEventApi.getProfile(storedToken)
                .then((res) => {
                    if (res.data?.email) setEmail(res.data.email);
                })
                .catch(() => { });
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const payload: any = {};
            if (mode === "INDIVIDUAL") payload.email = email;
            if (mode === "TEAM") payload.teamCode = teamCode;

            await TechEventApi.registerForEvent(eventId, payload);

            // Redirect to dashboard with success query param or something
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to register for event.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto py-16 px-4 animate-fade-in-up">
            <Link href="/events" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group font-bold">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Events
            </Link>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-violet-500 via-cyan-400 to-indigo-500 left-0" />

                <div className="mb-8 text-center">
                    <div className="w-20 h-20 bg-slate-900 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-inner border border-slate-700">
                        <Code2 size={40} className="text-cyan-400" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-100">Event Enrollment</h1>
                    <p className="text-slate-400 mt-2 font-medium">Target Node: #{eventId}</p>
                </div>

                {token && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 mb-6 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm">
                        Active Terminal Session Detected
                    </div>
                )}

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 mb-6 rounded-xl flex items-start gap-3 shadow-lg">
                        <ShieldAlert className="shrink-0 mt-0.5" size={18} />
                        <span className="text-sm font-bold">{error}</span>
                    </div>
                )}

                <div className="flex gap-2 mb-8 bg-slate-900 p-2 rounded-xl border border-slate-700">
                    <button
                        type="button"
                        onClick={() => setMode("INDIVIDUAL")}
                        className={`flex-1 py-3 rounded-lg text-sm font-black uppercase tracking-wider transition-all ${mode === 'INDIVIDUAL' ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        Individual
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("TEAM")}
                        className={`flex-1 py-3 rounded-lg text-sm font-black uppercase tracking-wider transition-all ${mode === 'TEAM' ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        Squad
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    {mode === "INDIVIDUAL" ? (
                        <div className="space-y-2 relative">
                            <label className="text-sm font-bold text-slate-300 ml-1">Participant Registered Email</label>
                            <input
                                required
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-slate-900/80 border border-slate-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 rounded-xl p-4 outline-none text-slate-100 transition-all font-mono shadow-inner text-lg"
                                placeholder="hacker@college.edu"
                            />
                        </div>
                    ) : (
                        <div className="space-y-2 relative">
                            <label className="text-sm font-bold text-slate-300 ml-1">Squad Identity Code (Team Code)</label>
                            <input
                                required
                                type="text"
                                value={teamCode}
                                onChange={e => setTeamCode(e.target.value)}
                                className="w-full bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl p-4 outline-none text-slate-100 transition-all font-mono shadow-inner text-lg uppercase"
                                placeholder="e.g. B9A44128"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`
              w-full py-4 mt-8 text-white font-black text-lg rounded-xl shadow-lg disabled:opacity-50 transition-all transform hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wide
              ${mode === 'INDIVIDUAL' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 drop-shadow-[0_10px_20px_rgba(139,92,246,0.3)]' : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 drop-shadow-[0_10px_20px_rgba(6,182,212,0.3)]'}
            `}
                    >
                        {loading ? "Running Deployment..." : "Execute Enrollment"}
                    </button>
                </form>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
                .animate-fade-in-up { animation: fade-in-up 0.4s ease-out forwards; }
            `}} />
        </div>
    );
}
