"use client";

import React from "react";
import Link from "next/link";
import { 
    ChevronLeft, 
    ChevronRight, 
    ExternalLink, 
    User,
    Trophy,
    Target
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Participant {
    id: number;
    stellarId: string;
    name: string;
    email: string;
    college: string;
    xpPoints: number;
    registeredEvents: string[];
    statuses: string[];
}

interface ParticipantTableProps {
    participants: Participant[];
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    isLoading: boolean;
}

export default function ParticipantTable({ 
    participants, 
    currentPage, 
    totalPages, 
    onPageChange,
    isLoading 
}: ParticipantTableProps) {
    if (isLoading) {
        return (
            <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px] animate-pulse">
                <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Syncing participant data...</p>
            </div>
        );
    }

    if (participants.length === 0) {
        return (
            <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-12 flex flex-col items-center justify-center min-h-[400px]">
                <div className="bg-slate-800 p-4 rounded-full mb-4">
                    <User size={32} className="text-slate-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-200">No participants found</h3>
                <p className="text-slate-500 mt-1">Try adjusting your filters or search query.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="overflow-hidden bg-slate-900/50 border border-slate-800 rounded-2xl shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-800/50 border-b border-slate-800">
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Participant</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">College</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">XP Points</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Events</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {participants.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-slate-600/50 group-hover:border-violet-500/50 transition-colors">
                                            <span className="text-xs font-black text-slate-300">{p.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-100">{p.name}</p>
                                            <p className="text-xs text-slate-500 font-mono">{p.stellarId}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm text-slate-400">{p.college}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col items-center">
                                        <div className="flex items-center gap-1 text-amber-400 font-black">
                                            <Trophy size={14} />
                                            <span>{p.xpPoints}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                                        {p.registeredEvents.slice(0, 2).map((event, idx) => (
                                            <span key={idx} className="px-2 py-0.5 bg-slate-800 text-[10px] font-bold text-slate-400 rounded-md border border-slate-700">
                                                {event}
                                            </span>
                                        ))}
                                        {p.registeredEvents.length > 2 && (
                                            <span className="text-[10px] text-slate-500 font-bold">+{p.registeredEvents.length - 2} more</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Link 
                                        href={`/admin/participants/${p.id}`}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 text-violet-400 hover:bg-violet-500 hover:text-white transition-all rounded-lg text-xs font-bold border border-violet-500/20"
                                    >
                                        View Profile <ExternalLink size={12} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between px-2">
                <p className="text-sm text-slate-500">
                    Page <span className="font-bold text-slate-300">{currentPage + 1}</span> of <span className="font-bold text-slate-300">{totalPages}</span>
                </p>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 0}
                        className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage >= totalPages - 1}
                        className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
