"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/Sidebar";
import TechEventApi from "@/lib/api";
import { 
    ArrowLeft, 
    User, 
    Mail, 
    Phone, 
    School, 
    Github, 
    Trophy, 
    Calendar,
    Users,
    CheckCircle2,
    XCircle,
    Star,
    Save,
    AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ParticipantDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [participant, setParticipant] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState({ text: "", type: "" });

    // Progress update state
    const [editMode, setEditMode] = useState<number | null>(null);
    const [updateForm, setUpdateForm] = useState({
        status: "",
        position: "",
        score: "",
        notes: ""
    });

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const response = await TechEventApi.getParticipantDetail(id as string);
                setParticipant(response.data);
            } catch (error) {
                console.error("Failed to fetch detail:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    const handleUpdateClick = (participation: any) => {
        setEditMode(participation.eventId);
        setUpdateForm({
            status: participation.status,
            position: participation.position || "",
            score: participation.xpAwarded || "",
            notes: ""
        });
    };

    const handleSaveUpdate = async (eventId: number) => {
        setUpdating(true);
        try {
            await TechEventApi.updateProgress({
                registrantId: Number(id),
                eventId: eventId,
                status: updateForm.status,
                position: updateForm.position ? Number(updateForm.position) : undefined,
                score: updateForm.score ? Number(updateForm.score) : undefined,
                notes: updateForm.notes
            });
            
            setMessage({ text: "Progress updated successfully!", type: "success" });
            setEditMode(null);
            
            // Refresh data
            const response = await TechEventApi.getParticipantDetail(id as string);
            setParticipant(response.data);
            
            setTimeout(() => setMessage({ text: "", type: "" }), 3000);
        } catch (error) {
            setMessage({ text: "Failed to update progress.", type: "error" });
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return <div className="flex min-h-screen bg-slate-950 items-center justify-center text-slate-400">Loading profile...</div>;
    }

    if (!participant) {
        return <div className="flex min-h-screen bg-slate-950 items-center justify-center text-slate-400">Participant not found.</div>;
    }

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200">
            <AdminSidebar />
            
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    <button 
                        onClick={() => router.back()}
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-200 mb-8 transition-colors group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to List
                    </button>

                    {message.text && (
                        <div className={cn(
                            "mb-6 p-4 rounded-xl flex items-center gap-3 animate-slide-up",
                            message.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                        )}>
                            {message.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                            <span className="font-bold text-sm">{message.text}</span>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Profile Info Card */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-600" />
                                
                                <div className="w-24 h-24 rounded-3xl bg-slate-800 mx-auto mb-6 flex items-center justify-center border border-slate-700 shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
                                    <User size={40} className="text-violet-400" />
                                </div>
                                
                                <h2 className="text-2xl font-black text-white">{participant.name}</h2>
                                <p className="text-violet-400 font-mono text-sm mb-6">{participant.stellarId}</p>
                                
                                <div className="flex items-center justify-center gap-2 bg-slate-800/50 py-2 rounded-xl border border-slate-700/50 mb-8">
                                    <Trophy size={16} className="text-amber-400" />
                                    <span className="font-black text-slate-100">{participant.xpPoints} <span className="text-[10px] text-slate-500 uppercase ml-1">XP</span></span>
                                </div>

                                <div className="space-y-4 text-left">
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <Mail size={16} /> <span className="text-xs font-medium truncate">{participant.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <Phone size={16} /> <span className="text-xs font-medium">{participant.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <School size={16} /> <span className="text-xs font-medium">{participant.college} (Year {participant.yearOfStudy})</span>
                                    </div>
                                    {participant.githubUrl && (
                                        <a href={participant.githubUrl} target="_blank" className="flex items-center gap-3 text-violet-400 hover:text-violet-300 transition-colors">
                                            <Github size={16} /> <span className="text-xs font-medium truncate">{participant.githubUrl.split('/').pop()}</span>
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Teams Card */}
                            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Users size={16} /> Team Associations
                                </h3>
                                {participant.teams.length > 0 ? (
                                    <div className="space-y-3">
                                        {participant.teams.map((team: any) => (
                                            <div key={team.id} className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                                <p className="font-bold text-slate-100">{team.teamName}</p>
                                                <p className="text-[10px] text-violet-400 font-mono mb-2 uppercase">{team.teamCode}</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {team.memberNames.map((name: string, i: number) => (
                                                        <span key={i} className="text-[9px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-800">{name}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-slate-600 text-sm italic">No team registrations found.</p>
                                )}
                            </div>
                        </div>

                        {/* Events and Progress Section */}
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
                                <Calendar size={20} className="text-violet-500" /> Registered Events & Progress
                            </h3>

                            <div className="space-y-4">
                                {participant.eventParticipations.map((ep: any) => (
                                    <div key={ep.eventId} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-lg group">
                                        <div className="p-6 flex items-start justify-between">
                                            <div className="flex gap-4">
                                                <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:border-violet-500/30 transition-colors">
                                                    <Calendar size={20} className="text-slate-500" />
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-bold text-slate-100">{ep.eventName}</h4>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        <span className={cn(
                                                            "text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider border",
                                                            ep.status === 'WINNER' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                                                            ep.status === 'QUALIFIED' ? "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" :
                                                            ep.status === 'ELIMINATED' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                                                            "bg-slate-800 text-slate-500 border-slate-700"
                                                        )}>
                                                            {ep.status}
                                                        </span>
                                                        {ep.position && (
                                                            <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                                                                <Star size={10} /> Position #{ep.position}
                                                            </span>
                                                        )}
                                                        {ep.xpAwarded !== null && (
                                                            <span className="text-[10px] font-bold text-violet-400">
                                                                +{ep.xpAwarded} XP Earned
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {editMode !== ep.eventId ? (
                                                <button 
                                                    onClick={() => handleUpdateClick(ep)}
                                                    className="px-4 py-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl text-xs font-bold border border-slate-700 transition-all hover:bg-slate-700"
                                                >
                                                    Update Status
                                                </button>
                                            ) : (
                                                <button 
                                                    onClick={() => setEditMode(null)}
                                                    className="px-4 py-2 bg-red-500/10 text-red-400 rounded-xl text-xs font-bold border border-red-500/20 transition-all"
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </div>

                                        {editMode === ep.eventId && (
                                            <div className="px-6 pb-6 pt-2 border-t border-slate-800 bg-slate-900/50 animate-fade-in">
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                                    <div className="space-y-1.5">
                                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Status</label>
                                                        <select 
                                                            value={updateForm.status}
                                                            onChange={(e) => setUpdateForm({...updateForm, status: e.target.value})}
                                                            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-slate-200 outline-none focus:border-violet-500"
                                                        >
                                                            <option value="REGISTERED">Registered</option>
                                                            <option value="QUALIFIED">Qualified</option>
                                                            <option value="ELIMINATED">Eliminated</option>
                                                            <option value="WINNER">Winner</option>
                                                        </select>
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Position</label>
                                                        <input 
                                                            type="number"
                                                            value={updateForm.position}
                                                            onChange={(e) => setUpdateForm({...updateForm, position: e.target.value})}
                                                            placeholder="e.g. 1"
                                                            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-slate-200 outline-none focus:border-violet-500"
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">XP Points</label>
                                                        <input 
                                                            type="number"
                                                            value={updateForm.score}
                                                            onChange={(e) => setUpdateForm({...updateForm, score: e.target.value})}
                                                            placeholder="e.g. 100"
                                                            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-slate-200 outline-none focus:border-violet-500"
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5 flex items-end">
                                                        <button 
                                                            onClick={() => handleSaveUpdate(ep.eventId)}
                                                            disabled={updating}
                                                            className="w-full h-9 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-violet-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                                        >
                                                            {updating ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
                                                            {updating ? "Saving..." : "Save Progress"}
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="mt-4">
                                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block ml-1">Internal Notes</label>
                                                    <textarea 
                                                        value={updateForm.notes}
                                                        onChange={(e) => setUpdateForm({...updateForm, notes: e.target.value})}
                                                        placeholder="Add judge feedback or performance notes..."
                                                        className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 outline-none focus:border-violet-500 min-h-[80px]"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
