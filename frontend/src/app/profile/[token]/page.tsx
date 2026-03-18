"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { TechEventApi } from "@/lib/api";
import { ProfileCard } from "@/components/ProfileCard";
import { Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
    const params = useParams();
    const token = params.token as string;

    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (token) {
            TechEventApi.getProfile(token)
                .then(res => setProfile(res.data))
                .catch(err => setError(err.response?.data?.error || "Profile not found."))
                .finally(() => setLoading(false));
        }
    }, [token]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400 space-y-4">
            <Loader2 className="animate-spin w-16 h-16 text-cyan-400" />
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto text-center space-y-6">
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center">
                <AlertCircle className="text-red-500 w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-slate-100">Profile Not Found</h2>
            <p className="text-slate-400">{error}</p>
            <Link href="/" className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg transition-colors font-semibold">
                Return Home
            </Link>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto py-8">
            {/* Dynamic Background Effect depending on XP level */}
            <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-violet-900/40 via-slate-900/80 to-slate-900 -z-10" />

            <div className="sticky top-4 z-50 flex justify-end mb-8 pointer-events-none">
                <Link
                    href="/"
                    className="pointer-events-auto px-4 py-2 bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 text-slate-300 rounded-full border border-slate-700/50 shadow-lg text-sm font-semibold transition-all hover:text-white"
                >
                    TechFest Home
                </Link>
            </div>

            {profile && <ProfileCard profile={profile} />}

            <div className="mt-12 text-center pb-8 border-t border-slate-800 pt-8 animate-fade-in delay-200">
                <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-3">ID Token</p>
                <div className="bg-slate-900/50 inline-block px-4 py-2 rounded-lg border border-slate-800 font-mono text-xs text-slate-600 mb-6 font-bold select-all">
                    {token}
                </div>
                <br />
                <a
                    href={`http://localhost:8080/api/qr/${token}/download`}
                    className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-slate-100 font-bold rounded-xl border border-slate-600 transition-all shadow-lg active:scale-95"
                >
                    Print ID Card
                </a>
            </div>
        </div>
    );
}
