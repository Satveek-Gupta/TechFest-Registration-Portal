import React from "react";
import Link from "next/link";
import { Calendar, MapPin, Trophy, Users } from "lucide-react";

interface EventCardProps {
    event: any;
    showRegister?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, showRegister = false }) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'UPCOMING': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
            case 'ONGOING': return 'bg-violet-500/20 text-violet-400 border-violet-500/30';
            case 'COMPLETED': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
            default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
        }
    };

    return (
        <div className="flex flex-col bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden transition-all hover:-translate-y-1 hover:shadow-violet-500/20">
            <div className="p-6 flex-grow flex flex-col gap-4">
                <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold font-heading text-slate-100">{event.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(event.status)}`}>
                        {event.status}
                    </span>
                </div>

                <p className="text-slate-400 text-sm line-clamp-2">{event.description}</p>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-slate-300 mt-2">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-violet-400" />
                        <span>{event.eventDate ? new Date(event.eventDate).toLocaleDateString() : 'TBA'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-violet-400" />
                        <span>{event.venue || 'TBA'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-violet-400" />
                        <span>{event.maxXp} XP Max</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-violet-400" />
                        <span>{event.type}</span>
                    </div>
                </div>
            </div>

            {showRegister && (
                <div className="p-4 border-t border-slate-700 bg-slate-800/50">
                    <Link
                        href={`/events/${event.id}/register`}
                        className="block w-full text-center py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-lg transition-colors"
                    >
                        Register Now
                    </Link>
                </div>
            )}
        </div>
    );
};
