"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { QRScanner } from "@/components/QRScanner";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ScanPage() {
    const router = useRouter();

    const handleScan = (token: string) => {
        if (token) {
            router.push(`/profile/${token}`);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-12 px-4">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-10 transition-colors group">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back Home
            </Link>

            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-black text-slate-100 mb-4 tracking-tight">Access Port</h1>
                <p className="text-slate-400 text-lg max-w-md mx-auto">Scan participant QR codes to securely verify identity, log events, and record results.</p>
            </div>

            <div className="animate-fade-in-up">
                <QRScanner onScan={handleScan} />
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
        </div>
    );
}
