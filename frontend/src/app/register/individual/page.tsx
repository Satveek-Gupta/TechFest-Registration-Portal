"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TechEventApi } from "@/lib/api";
import { QRCodeDisplay } from "@/components/QRCodeDisplay";

export default function IndividualRegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        college: "",
        yearOfStudy: "",
        githubUrl: ""
    });
    const [loading, setLoading] = useState(false);
    const [successToken, setSuccessToken] = useState<string | null>(null);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await TechEventApi.registerIndividual({
                ...formData,
                yearOfStudy: parseInt(formData.yearOfStudy)
            });
            setSuccessToken(res.data.qrToken);
        } catch (err: any) {
            setError(err.response?.data?.error || "Registration failed. Please check inputs.");
        } finally {
            setLoading(false);
        }
    };

    if (successToken) {
        return (
            <div className="max-w-xl mx-auto py-12 space-y-8 animate-fade-in">
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-xl text-center shadow-lg backdrop-blur-sm">
                    <h2 className="text-3xl font-extrabold mb-2">Registration Successful! 🎉</h2>
                    <p className="text-emerald-300/80 font-medium">Welcome to TechFest 2026. Keep your QR code safe!</p>
                </div>

                <QRCodeDisplay token={successToken} />

                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => router.push(`/profile/${successToken}`)}
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-xl border border-slate-600 transition-colors shadow-lg"
                    >
                        View My Profile
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto py-12 relative animate-slide-up">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-violet-600/10 blur-[120px] -z-10 rounded-full" />

            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent transform transition-all hover:scale-105 duration-300 mb-4 inline-block">
                    Individual Entry
                </h1>
                <p className="text-slate-400 font-medium text-lg">Secure your spot in the arena.</p>
            </div>

            <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700/80 shadow-2xl p-6 sm:p-8">
                {error && (
                    <div className="bg-red-500/10 border-l-4 border-red-500 text-red-400 p-4 mb-8 rounded-r-lg font-medium animate-shake">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Full Name <span className="text-red-400">*</span></label>
                            <input
                                required
                                type="text"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-slate-100 placeholder-slate-600 shadow-inner"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Email <span className="text-red-400">*</span></label>
                            <input
                                required
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-slate-100 placeholder-slate-600 shadow-inner"
                                placeholder="john@college.edu"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Phone Number <span className="text-red-400">*</span></label>
                            <input
                                required
                                type="tel"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-slate-100 placeholder-slate-600 shadow-inner"
                                placeholder="+1234567890"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">College <span className="text-red-400">*</span></label>
                            <input
                                required
                                type="text"
                                value={formData.college}
                                onChange={e => setFormData({ ...formData, college: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-slate-100 placeholder-slate-600 shadow-inner"
                                placeholder="Tech University"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Year of Study <span className="text-red-400">*</span></label>
                            <select
                                required
                                value={formData.yearOfStudy}
                                onChange={e => setFormData({ ...formData, yearOfStudy: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-slate-100 shadow-inner appearance-none custom-select-arrow"
                            >
                                <option value="" disabled className="text-slate-500">Select Year</option>
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year +</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">GitHub URL</label>
                            <input
                                type="url"
                                value={formData.githubUrl}
                                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-slate-100 placeholder-slate-600 shadow-inner"
                                placeholder="https://github.com/johndoe"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 mt-8 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-extrabold text-lg rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.2)] disabled:opacity-50 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </span>
                        ) : "Join The Fest"}
                    </button>
                </form>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-shake { animation: shake 0.4s ease-in-out; }
        
        .custom-select-arrow {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.2rem;
          padding-right: 2.5rem;
        }
      `}} />
        </div>
    );
}
