import React from "react";
import { Trophy } from "lucide-react";

interface LeaderboardProps {
    data: any[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <div className="text-center py-12 text-slate-400">No participants ranked yet.</div>;
    }

    return (
        <div className="overflow-x-auto bg-slate-800 rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900/80 text-slate-300 text-sm uppercase font-semibold tracking-wider">
                    <tr>
                        <th className="px-6 py-5 w-24 text-center">Rank</th>
                        <th className="px-6 py-5">Participant</th>
                        <th className="px-6 py-5 hidden md:table-cell">College</th>
                        <th className="px-6 py-5 text-right rounded-tr-2xl">XP Points</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                    {data.map((user, idx) => (
                        <tr
                            key={user.id}
                            className={`
                group transition-all duration-200
                ${idx < 3 ? 'bg-slate-800/80 hover:bg-slate-700/60' : 'hover:bg-slate-800/60'}
              `}
                        >
                            <td className="px-6 py-4 text-center">
                                {idx === 0 ? <Trophy className="inline text-yellow-500 w-6 h-6 animate-pulse" /> :
                                    idx === 1 ? <Trophy className="inline text-slate-300 w-5 h-5" /> :
                                        idx === 2 ? <Trophy className="inline text-amber-600 w-5 h-5" /> :
                                            <span className="text-slate-500 font-bold font-mono">#{idx + 1}</span>}
                            </td>
                            <td className="px-6 py-4">
                                <div className="font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                                    {user.name}
                                </div>
                                <div className="text-xs text-slate-500 mt-1">{user.githubUrl || "No GitHub"}</div>
                            </td>
                            <td className="px-6 py-4 text-slate-400 hidden md:table-cell">
                                {user.college}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <span className={`
                  font-black text-lg p-2 rounded-lg
                  ${idx === 0 ? 'text-yellow-400 bg-yellow-400/10' :
                                        idx === 1 ? 'text-slate-300 bg-slate-300/10' :
                                            idx === 2 ? 'text-amber-500 bg-amber-500/10' : 'text-slate-300'}
                `}>
                                    {user.xpPoints}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
