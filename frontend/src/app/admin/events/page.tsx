"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, PlusCircle } from "lucide-react";
import { TechEventApi } from "@/lib/api";

export default function AdminEvents() {
    const [formData, setFormData] = useState({
        slug: "",
        name: "",
        description: "",
        type: "INDIVIDUAL",
        maxParticipants: 1,
        maxXp: 100
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "maxParticipants" || name === "maxXp" ? Number(value) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await TechEventApi.createEvent(formData);
            setSuccess(`Event '${formData.name}' successfully deployed to the arena! 🚀`);
            setFormData({
                slug: "",
                name: "",
                description: "",
                type: "INDIVIDUAL",
                maxParticipants: 1,
                maxXp: 100
            });
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to create the event. Check backend logs.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4 animate-fade-in-up">
            <Link href="/admin" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors font-semibold">
                <ArrowLeft size={18} /> Dashboard
            </Link>

            <h1 className="text-4xl text-slate-100 font-black mb-8 border-b border-slate-700 pb-4 flex items-center gap-3">
                <PlusCircle className="text-cyan-500" size={32} /> Create Event
            </h1>

            <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Save size={150} />
                </div>

                {error && <div className="text-red-400 mb-6 font-semibold bg-red-500/10 p-4 rounded-lg border border-red-500/20">{error}</div>}
                {success && <div className="text-cyan-400 mb-6 font-bold bg-cyan-500/10 p-4 rounded-lg border border-cyan-500/20">{success}</div>}

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Event Name</label>
                            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium shadow-inner" placeholder="e.g. Hackathon 2026" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Slug (URL endpoint)</label>
                            <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono text-sm shadow-inner" placeholder="e.g. hackathon-26" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 ml-1">Description</label>
                        <textarea required name="description" value={formData.description} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all h-28 shadow-inner" placeholder="Describe the challenges and rules..."></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Type</label>
                            <select name="type" value={formData.type} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-cyan-500 shadow-inner appearance-none cursor-pointer">
                                <option value="INDIVIDUAL">Individual</option>
                                <option value="TEAM">Team</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Max XP Pool</label>
                            <input required type="number" name="maxXp" min="10" value={formData.maxXp} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-mono shadow-inner" placeholder="e.g. 500" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Team Size Limit</label>
                            <input required type="number" name="maxParticipants" min="1" value={formData.maxParticipants} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-mono shadow-inner border-l-4 border-l-cyan-600" title="Max sizes for teams (Leave as 1 for Indiv.)" />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="w-full py-4 mt-8 bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-black text-lg rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:-translate-y-0.5 transition-all active:scale-[0.98]">
                        {loading ? 'Booting Application...' : 'Deploy Event'}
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
