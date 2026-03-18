"use client";

import React, { useState } from "react";
import { MoveRight, ShieldCheck, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TechEventApi } from "@/lib/api";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await TechEventApi.authenticateUser(email);
            const token = res.data; // The backend returns the qrToken as plain string
            localStorage.setItem("techfest_user_token", token);
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.response?.data?.error || "Invalid email or participant not registered.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in-up">
            <div className="max-w-md w-full relative">
                <div className="absolute -top-12 -left-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-[60px] pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-violet-500/20 rounded-full blur-[60px] pointer-events-none" />

                <div className="bg-slate-800/80 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-slate-700 shadow-[0_8px_30px_rgb(0,0,0,0.5)] relative z-10">
                    <div className="text-center mb-10">
                        <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-slate-600/50 shadow-inner">
                            <ShieldCheck className="text-cyan-400 w-10 h-10" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-100 mb-2">Participant Login</h1>
                        <p className="text-slate-400 font-medium">Access your TechFest dashboard, view stats, and track your rankings.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2 relative">
                            <label className="text-sm font-bold text-slate-300 ml-1">Registered Email ID</label>
                            <div className="relative flex items-center">
                                <Mail className="absolute left-4 text-slate-500" size={20} />
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="hacker@college.edu"
                                    className="w-full bg-slate-900/80 border border-slate-700 p-4 pl-12 rounded-xl text-slate-100 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium shadow-inner"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !email}
                            className="w-full bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white font-black text-lg p-4 rounded-xl shadow-lg hover:shadow-cyan-500/25 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {loading ? "Authenticating..." : "Access Dashboard"}
                            {!loading && <MoveRight className="group-hover:translate-x-1 transition-transform" size={20} />}
                        </button>
                    </form>

                    <p className="text-center mt-8 text-slate-500 text-sm font-medium">
                        Not registered yet? <Link href="/register/individual" className="text-cyan-400 hover:text-cyan-300 transition-colors">Register Now</Link>
                    </p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
                .animate-fade-in-up { animation: fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
            `}} />
        </div>
    );
}
