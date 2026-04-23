"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/Sidebar";
import TechEventApi from "@/lib/api";
import { 
    ArrowLeft, 
    Calendar, 
    Users, 
    Download,
    Search,
    UserCheck,
    Trophy
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function EventParticipantsPage() {
    const { id } = useParams();
    const router = useRouter();
    const [participants, setParticipants] = useState([]);
    const [event, setEvent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const eventRes = await TechEventApi.getEventById(id as string);
                setEvent(eventRes.data);

                const response = await TechEventApi.getEventParticipants(id as string);
                setParticipants(response.data);
            } catch (error) {
                console.error("Failed to fetch event participants:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const filteredParticipants = participants.filter((p: any) => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.stellarId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="flex min-h-screen bg-slate-950 items-center justify-center text-slate-400">Loading arena data...</div>;
    }

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200">
            <AdminSidebar />
            
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl mx-auto">
                    <button 
                        onClick={() => router.back()}
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-200 mb-8 transition-colors group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
                    </button>

                    <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="bg-violet-500/20 p-2 rounded-lg text-violet-400">
                                    <Calendar size={20} />
                                </div>
                                <span className="text-xs font-bold text-violet-500 uppercase tracking-widest">Event Roster</span>
                            </div>
                            <h1 className="text-4xl font-black text-white">{event?.name || "Event Participants"}</h1>
                            <p className="text-slate-400 mt-2 max-w-xl">{event?.description || "Manage participants specifically for this event."}</p>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
                                <Download size={16} /> Export List
                            </button>
                        </div>
                    </header>

                    {/* Search & Stats */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                        <div className="lg:col-span-3 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search within this event..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-slate-100 outline-none focus:border-violet-500/50 transition-all shadow-inner"
                            />
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center gap-4">
                            <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-400">
                                <UserCheck size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Seeded</p>
                                <p className="text-xl font-black text-white">{participants.length}</p>
                            </div>
                        </div>
                    </div>

                    {/* Participant Grid/List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredParticipants.map((p: any) => {
                            // Find the specific status for THIS event
                            const idx = p.registeredEvents.indexOf(event?.name);
                            const status = p.statuses[idx] || 'REGISTERED';
                            
                            return (
                                <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all group relative overflow-hidden">
                                    <div className={cn(
                                        "absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rotate-45 opacity-10",
                                        status === 'WINNER' ? "bg-amber-500" : "bg-slate-500"
                                    )} />
                                    
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 text-slate-300 font-black">
                                            {p.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-100">{p.name}</p>
                                            <p className="text-[10px] text-slate-500 font-mono">{p.stellarId}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Trophy size={14} className="text-amber-500" />
                                            <span className="text-xs font-bold text-slate-300">{p.xpPoints} XP</span>
                                        </div>
                                        <span className={cn(
                                            "text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider border",
                                            status === 'WINNER' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                                            status === 'QUALIFIED' ? "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" :
                                            status === 'ELIMINATED' ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                            "bg-slate-800 text-slate-500 border-slate-700"
                                        )}>
                                            {status}
                                        </span>
                                    </div>

                                    <button 
                                        onClick={() => router.push(`/admin/participants/${p.id}`)}
                                        className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg border border-slate-700 transition-colors"
                                    >
                                        Review Profile
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    
                    {filteredParticipants.length === 0 && (
                        <div className="text-center py-20 bg-slate-900/30 border border-dashed border-slate-800 rounded-3xl mt-8">
                            <Users size={48} className="mx-auto text-slate-700 mb-4" />
                            <p className="text-slate-500 font-medium">No participants matched your search in this arena.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
