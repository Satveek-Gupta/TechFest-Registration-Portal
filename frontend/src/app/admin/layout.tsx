"use client";

import React, { useState, useEffect } from "react";
import { Lock } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const authStat = localStorage.getItem("techfest_admin_auth");
        if (authStat === "true") {
            setIsAuthenticated(true);
        }
        setIsChecking(false);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // A simple static password check for the UI
        if (password === "securesystem") {
            localStorage.setItem("techfest_admin_auth", "true");
            setIsAuthenticated(true);
            setError("");
        } else {
            setError("Access denied: Invalid credentials.");
            setPassword("");
        }
    };

    if (isChecking) {
        return <div className="min-h-[60vh] flex items-center justify-center"></div>;
    }

    if (!isAuthenticated) {
        return (
            <div className="flex flex-col items-center justify-center px-4 py-20 relative animate-fade-in">
                <div className="w-full max-w-md absolute top-0 mt-8 flex justify-start z-20">
                    <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors bg-slate-800/50 py-2 px-4 rounded-full border border-slate-700/50">
                        <ArrowLeft size={16} /> Back Home
                    </Link>
                </div>

                <div className="bg-slate-800/90 p-8 sm:p-10 rounded-3xl border border-slate-700 w-full max-w-md shadow-2xl relative z-10 backdrop-blur-xl mt-12">
                    <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-red-500 via-amber-500 to-red-500 left-0 rounded-t-3xl" />

                    <div className="text-center mb-8">
                        <div className="bg-slate-900 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-700 shadow-inner rotate-3">
                            <Lock className="text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" size={32} />
                        </div>
                        <h1 className="text-3xl font-black text-slate-100 mb-2 tracking-tight">System Locked</h1>
                        <p className="text-slate-400 text-sm">Please provide the master protocol cipher to instantiate the control panel.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {error && (
                            <div className="text-red-400 bg-red-500/10 p-3.5 rounded-xl text-sm text-center font-bold border border-red-500/20 animate-shake">
                                {error}
                            </div>
                        )}
                        <input
                            type="password"
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-slate-100 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-mono tracking-[0.3em] text-center shadow-inner"
                            autoFocus
                        />
                        <button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-extrabold text-lg py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                            Decrypt & Login
                        </button>
                    </form>
                </div>

                <style dangerouslySetInnerHTML={{
                    __html: `
                    @keyframes shake {
                        0%, 100% { transform: translateX(0); }
                        25% { transform: translateX(-5px); }
                        75% { transform: translateX(5px); }
                    }
                    .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
                `}} />
            </div>
        );
    }

    return (
        <div className="relative">
            <div className="absolute top-4 right-4 z-50">
                <button
                    onClick={() => {
                        localStorage.removeItem("techfest_admin_auth");
                        setIsAuthenticated(false);
                    }}
                    className="bg-red-500/10 text-red-400 border border-red-500/30 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-red-500/20 transition-colors uppercase tracking-wider"
                >
                    Lock System
                </button>
            </div>
            {children}
        </div>
    );
}
