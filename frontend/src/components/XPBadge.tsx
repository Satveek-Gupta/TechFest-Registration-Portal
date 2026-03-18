import React from "react";

interface XPBadgeProps {
    xpPoints: number;
}

export const XPBadge: React.FC<XPBadgeProps> = ({ xpPoints }) => {
    // Simple level system: 300 xp per level
    const baseLineXp = 300;
    const level = Math.floor(xpPoints / baseLineXp) + 1;
    const xpInCurrentLevel = xpPoints % baseLineXp;
    const progressPercent = Math.min((xpInCurrentLevel / baseLineXp) * 100, 100);

    return (
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-md w-full max-w-sm">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Current Level</h4>
                    <div className="text-4xl font-extrabold bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent transform origin-left transition-transform hover:scale-105">
                        Lv. {level}
                    </div>
                </div>
                <div className="text-right">
                    <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total XP</h4>
                    <div className="text-2xl font-bold text-slate-100">{xpPoints}</div>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-semibold mb-1">
                    <span>{xpInCurrentLevel} XP</span>
                    <span>{baseLineXp} XP to next level</span>
                </div>
                <div className="h-3 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-1000 ease-out"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>
        </div>
    );
};
