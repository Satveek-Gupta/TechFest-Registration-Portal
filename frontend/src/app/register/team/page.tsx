"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TechEventApi } from "@/lib/api";
import { TeamForm } from "@/components/TeamForm";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";

export default function TeamRegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [successTeam, setSuccessTeam] = useState<any>(null);
    const [error, setError] = useState("");

    const handleSubmit = async (data: any) => {
        setLoading(true);
        setError("");
        try {
            const res = await TechEventApi.registerTeam(data);
            setSuccessTeam(res.data);
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to create team.");
        } finally {
            setLoading(false);
        }
    };

    if (successTeam) {
        return (
            <div className="max-w-2xl mx-auto py-16 animate-fade-in text-center space-y-8">
                <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users size={48} className="text-emerald-400" />
                </div>
                <h2 className="text-4xl font-extrabold text-slate-100 mb-4">Team Assembled! 🚀</h2>

                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 inline-block shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-cyan-500" />
                    <p className="text-slate-400 font-medium mb-2 uppercase tracking-widest text-sm">Your Team Code</p>
                    <p className="text-6xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent px-8 py-4 mb-2 select-all">
                        {successTeam.teamCode}
                    </p>
                    <p className="text-slate-400 text-sm italic">Share this code with your members.</p>
                </div>

                <div className="pt-8 flex gap-4 justify-center">
                    <Link href="/events" className="px-8 py-3 bg-violet-600 hover:bg-violet-500 transition-colors text-white font-bold rounded-xl shadow-lg">
                        View Events
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-12 relative animate-slide-up">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -z-10 rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/10 blur-[100px] -z-10 rounded-full" />

            <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-8 transition-colors group font-semibold">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back Home
            </Link>

            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-black text-slate-100 mb-4">Form Your <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">Squad</span></h1>
                <p className="text-slate-400 text-lg max-w-lg mx-auto leading-relaxed">Gather your finest developers, designers, and hackers. Teamwork makes the dream work.</p>
            </div>

            <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700 shadow-2xl p-6 sm:p-10 relative overflow-hidden flex flex-col items-center">
                <div className="absolute top-0 left-0 border-t-4 border-l-4 border-cyan-500 w-16 h-16 rounded-tl-2xl opacity-50"></div>
                <div className="absolute bottom-0 right-0 border-b-4 border-r-4 border-violet-500 w-16 h-16 rounded-br-2xl opacity-50"></div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 mb-8 rounded-lg w-full text-center font-medium">
                        {error}
                    </div>
                )}

                <TeamForm onSubmit={handleSubmit} isLoading={loading} />
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.6s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
        </div>
    );
}
