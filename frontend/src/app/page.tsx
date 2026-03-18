"use client";

import Link from "next/link";
import { Zap, Terminal, Code2, Users, ArrowRight } from "lucide-react";
import BubbleMenu from '@/components/BubbleMenu';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center space-y-16 relative overflow-hidden px-4">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-gradient-to-br from-violet-600/20 to-cyan-500/20 blur-[100px] rounded-full -z-10 pointer-events-none" />

      <div className="space-y-6 pt-12 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/80 text-cyan-400 font-semibold text-sm mb-4 tracking-wide shadow-lg backdrop-blur-sm">
          <Terminal size={14} /> STELLAR // APRIL 17-19, 2026
        </div>

        <h1 className="text-5xl sm:text-7xl font-black text-white leading-[1.1] max-w-4xl mx-auto tracking-tight">
          Enter The <br className="sm:hidden" />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent transform hover:scale-105 transition-transform inline-block">
            Arena
          </span>
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed my-8">
          Join us at Stellar, the ultimate tech showdown on April 17-19, 2026. Compete in hackathons, conquer capture-the-flags,
          and climb the global leaderboard to earn exclusive rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full w-max-3xl mx-auto z-10 animate-fade-in-up delay-150">
        <Link
          href="/register/individual"
          className="group relative flex flex-col items-center justify-center p-8 bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700 hover:border-violet-500/50 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.3)] backdrop-blur-sm overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="bg-violet-500/10 p-4 rounded-full text-violet-400 mb-6 group-hover:scale-110 transition-transform shadow-inner">
            <Code2 size={40} strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Individual Entry</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-[200px]">Going solo? Register here and claim your QR Identity.</p>
          <div className="flex items-center gap-2 text-violet-400 font-bold group-hover:gap-4 transition-all uppercase tracking-wider text-sm">
            Start Journey <ArrowRight size={16} />
          </div>
        </Link>

        <Link
          href="/register/team"
          className="group relative flex flex-col items-center justify-center p-8 bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700 hover:border-cyan-500/50 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.3)] backdrop-blur-sm overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="bg-cyan-500/10 p-4 rounded-full text-cyan-400 mb-6 group-hover:scale-110 transition-transform shadow-inner">
            <Users size={40} strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Create a Squad</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-[200px]">Group up with your friends and dominate team events.</p>
          <div className="flex items-center gap-2 text-cyan-400 font-bold group-hover:gap-4 transition-all uppercase tracking-wider text-sm">
            Assemble Team <ArrowRight size={16} />
          </div>
        </Link>
      </div>

      <BubbleMenu
        useFixedPosition={true}
        menuBg="#1e293b"
        menuContentColor="#f8fafc"
        className=""
        style={{}}
        onMenuClick={() => { }}
        logo={<Terminal size={24} className="text-cyan-400" />}
        items={[
          {
            label: 'Dashboard',
            href: '/login',
            ariaLabel: 'Dashboard',
            rotation: -5,
            hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' }
          },
          {
            label: 'Events',
            href: '/events',
            ariaLabel: 'Browse Events',
            rotation: 5,
            hoverStyles: { bgColor: '#eab308', textColor: '#111827' }
          },
          {
            label: 'Leaderboard',
            href: '/admin/leaderboard',
            ariaLabel: 'Leaderboard',
            rotation: -5,
            hoverStyles: { bgColor: '#f97316', textColor: '#ffffff' }
          },
          {
            label: 'Scan QR',
            href: '/scan',
            ariaLabel: 'Scan QR',
            rotation: 5,
            hoverStyles: { bgColor: '#06b6d4', textColor: '#ffffff' }
          }
        ]}
      />

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .delay-150 { animation-delay: 150ms; opacity: 0; }
      `}} />
    </div>
  );
}
