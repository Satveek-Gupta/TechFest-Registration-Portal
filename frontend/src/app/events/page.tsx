"use client";

import React, { useEffect, useState } from "react";
import { TechEventApi } from "@/lib/api";
import { EventCard } from "@/components/EventCard";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function EventsPage() {
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await TechEventApi.getAllEvents();
                setEvents(res.data);
            } catch (err) {
                setError("Failed to load events");
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back Home
            </Link>

            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-100 mt-2 mb-4 tracking-tight">Event Directory</h1>
                    <p className="text-slate-400 max-w-2xl text-lg">Browse ongoing and upcoming events. Choose your battlefield and register your entry!</p>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-4">
                    <Loader2 className="animate-spin text-cyan-400 w-12 h-12" />
                </div>
            ) : error ? (
                <div className="text-red-400 text-center py-12 p-6 bg-red-500/10 rounded-xl border border-red-500/30 max-w-md mx-auto">{error}</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                    {events.map((evt) => (
                        <EventCard key={evt.id} event={evt} showRegister={evt.status !== 'COMPLETED'} />
                    ))}
                    {events.length === 0 && (
                        <div className="col-span-full text-center py-20 text-slate-500 italic bg-slate-800/50 rounded-2xl border border-dashed border-slate-700">
                            No events available right now. Check back later!
                        </div>
                    )}
                </div>
            )}
            <style dangerouslySetInnerHTML={{
                __html: `
            @keyframes fade-in {from {opacity: 0; } to {opacity: 1; } }
            .animate-fade-in {animation: fade-in 0.6s ease-out forwards; }
      `}} />
        </div>
    );
}
