import React from "react";
import { XPBadge } from "./XPBadge";

interface ProfileCardProps {
    profile: any;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
    return (
        <div className="space-y-8">
            {/* Header section with identity and XP */}
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-slate-800/50 p-6 sm:p-8 rounded-2xl border border-slate-700">
                <div className="flex-grow space-y-2">
                    <h1 className="text-4xl font-extrabold text-slate-100">{profile.name}</h1>
                    <p className="text-lg text-slate-400">{profile.college}</p>
                    <div className="inline-flex items-center gap-2 bg-slate-700/50 px-3 py-1.5 rounded-lg border border-slate-600">
                        <span className="text-sm font-medium text-slate-300">Email:</span>
                        <span className="text-sm text-cyan-400">{profile.email}</span>
                    </div>
                </div>

                <div className="w-full md:w-auto shrink-0 flex justify-center">
                    <XPBadge xpPoints={profile.xpPoints || 0} />
                </div>
            </div>

            {/* Team Details */}
            {profile.team && (
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                    <h2 className="text-2xl font-bold mb-4 text-slate-100 flex items-center gap-2">
                        <span className="text-violet-400">#</span> {profile.team.teamName}
                    </h2>
                    <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm inline-block mb-4 text-slate-300 border border-slate-700">
                        Code: <span className="text-cyan-400">{profile.team.teamCode}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {profile.team.members.map((m: any, idx: number) => (
                            <div key={idx} className="bg-slate-700/30 p-3 rounded-lg flex items-center gap-3 border border-slate-600/50 hover:border-violet-500/30 transition-colors">
                                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold opacity-80 text-sm">
                                    {m.name.charAt(0)}
                                </div>
                                <div className="overflow-hidden">
                                    <p className="font-semibold text-slate-200 truncate">{m.name}</p>
                                    <p className="text-xs text-slate-400 truncate">{m.email}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Event Timeline */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h2 className="text-2xl font-bold mb-6 text-slate-100">Event Journey</h2>
                {(!profile.events || profile.events.length === 0) ? (
                    <p className="text-slate-400 italic bg-slate-900/40 p-6 rounded-lg text-center border border-dashed border-slate-700">
                        No events registered yet. Let's join some!
                    </p>
                ) : (
                    <div className="space-y-4">
                        {profile.events.map((e: any, idx: number) => (
                            <div key={idx} className="flex items-center flex-wrap gap-4 p-4 rounded-lg bg-slate-900/50 border border-slate-700 hover:border-slate-600 transition-colors">
                                <div className="flex-grow">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-slate-200">{e.eventName}</h3>
                                        <span className="text-xs font-semibold px-2 py-1 uppercase rounded-md bg-slate-700 text-slate-300">
                                            {e.eventType}
                                        </span>
                                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 ml-auto flex items-center gap-1">
                                            Participation ID: <span className="font-mono text-white text-sm">{e.participationId}</span>
                                        </span>
                                    </div>
                                    <div className="text-sm font-medium text-slate-400 flex items-center gap-2">
                                        Status: <span className={`
                      ${e.status === 'COMPLETED' ? 'text-emerald-400' : e.status === 'IN_PROGRESS' ? 'text-amber-400' : 'text-slate-400'}
                    `}>{e.status}</span>
                                    </div>
                                </div>

                                {e.status === 'COMPLETED' && e.xpAwarded !== null && (
                                    <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-700 pt-3 sm:pt-0 sm:pl-4 mt-3 sm:mt-0 w-full sm:w-auto">
                                        {e.position > 0 && e.position <= 3 && (
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border border-slate-600 text-xl shadow-inner">
                                                {e.position === 1 ? '🥇' : e.position === 2 ? '🥈' : '🥉'}
                                            </div>
                                        )}
                                        <div className="text-right">
                                            <span className="text-2xl font-bold text-cyan-400">+{e.xpAwarded}</span>
                                            <span className="text-xs text-slate-400 ml-1 font-semibold uppercase block">XP Earned</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
