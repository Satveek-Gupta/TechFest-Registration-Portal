"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface TeamFormProps {
    onSubmit: (data: any) => void;
    isLoading: boolean;
}

export const TeamForm: React.FC<TeamFormProps> = ({ onSubmit, isLoading }) => {
    const [teamName, setTeamName] = useState("");
    const [leaderEmail, setLeaderEmail] = useState("");
    const [memberEmails, setMemberEmails] = useState<string[]>([""]);

    const handleAddMember = () => {
        if (memberEmails.length < 4) { // Max 4 members + 1 leader = 5
            setMemberEmails([...memberEmails, ""]);
        }
    };

    const handleRemoveMember = (idx: number) => {
        const updated = [...memberEmails];
        updated.splice(idx, 1);
        setMemberEmails(updated);
    };

    const handleMemberChange = (idx: number, value: string) => {
        const updated = [...memberEmails];
        updated[idx] = value;
        setMemberEmails(updated);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validEmails = memberEmails.filter(e => e.trim() !== "");
        onSubmit({
            teamName,
            leaderEmail,
            memberEmails: [leaderEmail, ...validEmails]
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 flex flex-col items-center max-w-lg w-full">
            <div className="w-full space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Team Name <span className="text-red-400">*</span></label>
                <input
                    required
                    type="text"
                    value={teamName}
                    onChange={e => setTeamName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg p-3 outline-none transition-all text-slate-100 placeholder-slate-600"
                    placeholder="e.g. Byte Bandits"
                />
            </div>

            <div className="w-full space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">Leader Email <span className="text-red-400">*</span></label>
                <input
                    required
                    type="email"
                    value={leaderEmail}
                    onChange={e => setLeaderEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-slate-100"
                    placeholder="leader@college.edu"
                />
                <p className="text-xs text-slate-500 ml-1">Leader must register individually first.</p>
            </div>

            <div className="w-full">
                <div className="flex justify-between items-center mb-3 mt-4">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Team Members</label>
                    <span className="text-xs text-slate-500 font-medium">({memberEmails.length + 1}/5 max)</span>
                </div>

                <div className="space-y-3">
                    {memberEmails.map((email, idx) => (
                        <div key={idx} className="flex gap-2">
                            <input
                                type="email"
                                value={email}
                                required
                                onChange={e => handleMemberChange(idx, e.target.value)}
                                className="flex-grow bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500 transition-all text-slate-100 placeholder-slate-600"
                                placeholder="member@college.edu"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveMember(idx)}
                                className="p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/20 transition-colors"
                                title="Remove Member"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                {memberEmails.length < 4 && (
                    <button
                        type="button"
                        onClick={handleAddMember}
                        className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-dashed border-slate-600 transition-colors font-medium text-sm"
                    >
                        <Plus size={16} /> Add Member
                    </button>
                )}
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 mt-6 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.2)] disabled:opacity-50 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
            >
                {isLoading ? "Creating Team..." : "Register Team"}
            </button>
        </form>
    );
};
