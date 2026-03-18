import React from "react";
import { Download } from "lucide-react";

interface QRCodeDisplayProps {
    token: string;
}

export const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ token }) => {
    return (
        <div className="flex flex-col items-center justify-center p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-xl space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Your ID Card QR
            </h3>

            <div className="bg-white p-4 rounded-lg shadow-inner">
                {/* We use standard Next.js Image or raw img pointing to our backend */}
                <img
                    src={`http://localhost:8080/api/qr/${token}`}
                    alt="QR Code"
                    className="w-48 h-48 object-contain"
                />
            </div>

            <a
                href={`http://localhost:8080/api/qr/${token}/download`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-2 bg-violet-600 hover:bg-violet-500 transition-colors text-white font-semibold rounded-lg shadow-md"
            >
                <Download size={18} />
                Download ID Card
            </a>

            <p className="text-sm text-slate-400 text-center">
                Present this code at any TechFest booth to log your events!
            </p>
        </div>
    );
};
