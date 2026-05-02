'use client';

import { QRCodeSVG } from 'qrcode.react';

type QRCodeCardProps = {
  url: string;
  compact?: boolean;
};

export function QRCodeCard({ url, compact = false }: QRCodeCardProps) {
  return (
    <div className="glass-card soft-glow flex flex-col items-center rounded-[24px] p-4">
      <div className="rounded-[18px] bg-white p-3">
        <QRCodeSVG
          value={url}
          size={compact ? 148 : 184}
          bgColor="#ffffff"
          fgColor="#0f172a"
          level="H"
          includeMargin={false}
        />
      </div>
      <p className="mt-3 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
        Scan to download
      </p>
    </div>
  );
}
