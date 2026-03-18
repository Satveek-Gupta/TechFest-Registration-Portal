"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TechEventApi } from "@/lib/api";
import { ProfileCard } from "@/components/ProfileCard";
import { Loader2, AlertCircle, LogOut, Compass, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function UserDashboard() {
    const router = useRouter();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("techfest_user_token");
        if (!token) {
            router.push("/login"); // Redirect to login if no token
            return;
        }

        TechEventApi.getProfile(token)
            .then((res) => setProfile(res.data))
            .catch((err) => {
                setError(err.response?.data?.error || "We couldn't load your profile. Please login again.");
                localStorage.removeItem("techfest_user_token"); // Clean corrupt token
            })
            .finally(() => setLoading(false));
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("techfest_user_token");
        router.push("/login");
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-slate-400 space-y-6">
            <Loader2 className="animate-spin w-16 h-16 text-violet-400 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
            <p className="font-mono text-sm uppercase tracking-widest font-black text-violet-300">Decrypting Profile</p>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-md mx-auto text-center space-y-6 animate-fade-in-up">
            <div className="w-24 h-24 bg-red-500/10 rounded-3xl flex items-center justify-center border border-red-500/20 shadow-inner">
                <AlertCircle className="text-red-400 w-12 h-12" />
            </div>
            <h2 className="text-3xl font-black text-slate-100">Access Denied</h2>
            <p className="text-slate-400 font-medium">{error}</p>
            <Link href="/login" className="px-8 py-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.3)] font-black uppercase text-sm tracking-wider transition-all">
                Return to Login
            </Link>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 relative pb-20">
            {/* Dynamic Ambient Blur */}
            <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-cyan-900/40 via-violet-900/30 to-slate-900/5 -z-10 blur-3xl" />

            {/* Dashboard Header/Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6 animate-fade-in-up">
                <div className="flex items-center gap-4 border-b border-slate-700/50 pb-4 w-full sm:w-auto">
                    <div className="w-14 h-14 bg-gradient-to-tr from-cyan-500 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white">
                        <LayoutDashboard size={28} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-100 leading-tight">Terminal</h1>
                        <p className="text-slate-400 text-sm font-medium">Hello, {profile?.name}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <Link
                        href="/events"
                        className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-full font-bold text-sm shadow-md transition-all active:scale-95 group"
                    >
                        <Compass size={16} className="text-cyan-400 group-hover:animate-pulse" /> Browse Arena
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-full font-bold text-sm shadow-md transition-all active:scale-95"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>

            {/* Injected Profile Card Component */}
            <div className="animate-fade-in-up delay-100">
                {profile && <ProfileCard profile={profile} />}
            </div>

            {/* ID Token/QR Module */}
            <div className="mt-12 text-center pb-8 border-t border-slate-800 pt-8 animate-fade-in-up delay-200 bg-slate-800/20 rounded-3xl p-8 border border-slate-700/50">
                <p className="text-slate-400 text-sm uppercase tracking-widest font-bold mb-4 flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span> Participant ID Node
                </p>
                <div className="bg-slate-900/80 inline-block px-6 py-3 rounded-xl border border-slate-700/80 font-mono text-xl text-cyan-400 font-bold select-all shadow-inner tracking-widest">
                    #{profile?.id}
                </div>
                <div className="mt-8 flex justify-center gap-4">
                    <a
                        href={`http://localhost:8080/api/qr/${profile?.qrToken}/download`}
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-slate-100 font-black rounded-xl border border-slate-600 transition-all shadow-lg active:scale-95"
                    >
                        Print QR Code
                    </a>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
                .animate-fade-in-up { animation: fade-in-up 0.4s ease-out forwards; }
                .delay-100 { animation-delay: 100ms; }
                .delay-200 { animation-delay: 200ms; }
            `}} />
        </div>
    );
}
