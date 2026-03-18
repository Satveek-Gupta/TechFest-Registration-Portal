"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, UploadCloud, Users, CheckCircle, AlertCircle } from "lucide-react";
import { TechEventApi } from "@/lib/api";

export default function BulkImportPage() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setMessage(null);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setMessage(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await TechEventApi.importCsv(formData);
            setMessage({ text: `Success! Imported profile nodes & linked events for ${res.data.imported} users.`, type: 'success' });
            setFile(null);
        } catch (err: any) {
            setMessage({ text: err.response?.data?.error || "Failed to import CSV data.", type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4 animate-fade-in-up">
            <Link href="/admin" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group font-semibold">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Panel
            </Link>

            <div className="mb-10 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-inner border border-slate-700">
                    <Users className="text-cyan-400 w-8 h-8" />
                </div>
                <h1 className="text-4xl font-black text-slate-100 mb-4 tracking-tight">Bulk Participant Ingestion</h1>
                <p className="text-slate-400 text-lg">Format your nodes and upload a CSV file to generate profiles instantly.</p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden backdrop-blur-md">
                 <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-violet-500 via-cyan-400 to-indigo-500 left-0" />

                <div className="bg-slate-900/50 p-6 rounded-2xl mb-8 border border-slate-700/50">
                    <h3 className="text-lg font-bold text-slate-200 mb-3 flex items-center gap-2">
                        <AlertCircle size={20} className="text-amber-500" /> Required CSV Headers
                    </h3>
                    <div className="font-mono text-sm bg-slate-950 p-4 rounded-xl text-cyan-400 overflow-x-auto shadow-inner border border-slate-800">
                        Name, Email, Phone, College, Event_IDs
                    </div>
                    <p className="text-slate-500 text-xs mt-3 italic">
                        * Event_IDs should be semicolon-separated event node IDs (e.g. 5;6;7). Active emails can be used to log in.
                    </p>
                </div>

                {message && (
                    <div className={`p-4 mb-8 rounded-xl flex items-center gap-3 font-bold border ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                        {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleUpload} className="space-y-8">
                    <div className="relative border-2 border-dashed border-slate-600 rounded-2xl p-10 hover:border-cyan-500 transition-colors bg-slate-900/30 flex flex-col items-center justify-center text-center cursor-pointer group">
                        <UploadCloud size={48} className="text-slate-500 group-hover:text-cyan-400 transition-colors mb-4 group-hover:-translate-y-2 transform duration-300" />
                        <h3 className="text-xl font-bold text-slate-200 mb-2">Select Dataset</h3>
                        <p className="text-slate-500 font-medium text-sm mb-6">Drop your .csv databank here</p>
                        
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        
                        {file && (
                            <div className="bg-cyan-500/10 px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 font-bold font-mono text-sm truncate max-w-xs shadow-inner">
                                {file.name}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !file}
                        className="w-full h-14 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-black text-lg text-white shadow-[0_10px_20px_rgba(139,92,246,0.3)] transition-all flex items-center justify-center gap-3 uppercase tracking-wider active:scale-[0.98]"
                    >
                        {loading ? "Streaming Data Nodes..." : "Execute Bulk Ingestion"}
                    </button>
                </form>
            </div>
            
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
                .animate-fade-in-up { animation: fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
            `}} />
        </div>
    );
}
