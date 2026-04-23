"use client";

import React, { useState, useEffect, useCallback } from "react";
import AdminSidebar from "@/components/admin/Sidebar";
import ParticipantTable from "@/components/admin/ParticipantTable";
import TechEventApi from "@/lib/api";
import { Search, Filter, RefreshCw, Users } from "lucide-react";

export default function ParticipantsPage() {
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [filters, setFilters] = useState({
        name: "",
        eventId: "",
        status: ""
    });
    const [events, setEvents] = useState([]);

    const fetchParticipants = useCallback(async () => {
        setLoading(true);
        try {
            const response = await TechEventApi.getParticipants({
                page,
                size: 15,
                name: filters.name || undefined,
                eventId: filters.eventId || undefined,
                status: filters.status || undefined
            });
            setParticipants(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error("Failed to fetch participants:", error);
        } finally {
            setLoading(false);
        }
    }, [page, filters]);

    const fetchEvents = async () => {
        try {
            const response = await TechEventApi.getAllEvents();
            setEvents(response.data);
        } catch (error) {
            console.error("Failed to fetch events:", error);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchParticipants();
        }, 300); // Debounce search
        return () => clearTimeout(timer);
    }, [fetchParticipants]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setPage(0); // Reset to first page on filter change
    };

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200">
            <AdminSidebar />
            
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-10 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-black text-white flex items-center gap-3">
                                <Users className="text-violet-500" size={32} /> Participant Directory
                            </h1>
                            <p className="text-slate-400 mt-1">Review and manage all registered talent across TechFest.</p>
                        </div>
                        <button 
                            onClick={fetchParticipants}
                            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all hover:bg-slate-800 active:scale-95"
                        >
                            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
                        </button>
                    </header>

                    {/* Filters Section */}
                    <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl mb-8 backdrop-blur-sm shadow-xl">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="relative">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block ml-1">Search Participant</label>
                                <div className="relative group">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors" size={18} />
                                    <input 
                                        type="text"
                                        name="name"
                                        value={filters.name}
                                        onChange={handleFilterChange}
                                        placeholder="Name or Stellar ID..."
                                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-200 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block ml-1">Filter by Event</label>
                                <div className="relative group">
                                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors" size={18} />
                                    <select 
                                        name="eventId"
                                        value={filters.eventId}
                                        onChange={handleFilterChange}
                                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-200 appearance-none focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                                    >
                                        <option value="">All Events</option>
                                        {events.map((e: any) => (
                                            <option key={e.id} value={e.id}>{e.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block ml-1">Filter by Status</label>
                                <div className="relative group">
                                    <select 
                                        name="status"
                                        value={filters.status}
                                        onChange={handleFilterChange}
                                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 appearance-none focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                                    >
                                        <option value="">Any Status</option>
                                        <option value="REGISTERED">Registered</option>
                                        <option value="QUALIFIED">Qualified</option>
                                        <option value="ELIMINATED">Eliminated</option>
                                        <option value="WINNER">Winner</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <ParticipantTable 
                        participants={participants}
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                        isLoading={loading}
                    />
                </div>
            </main>
        </div>
    );
}
