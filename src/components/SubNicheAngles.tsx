import React, { useState } from "react";
import { Target, Copy, Check, Sparkles, ArrowUpRight } from "lucide-react";
import { SubNicheAngle } from "../types";

interface Props {
  subNiches?: SubNicheAngle[];
  isArabic: boolean;
}

export const SubNicheAngles: React.FC<Props> = ({ subNiches, isArabic }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!subNiches || subNiches.length === 0) return null;

  const handleCopyTag = (tag: string, index: number) => {
    navigator.clipboard.writeText(tag);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
        <Target className="w-4 h-4 text-emerald-400" />
        <h4 className="font-bold text-slate-100 text-sm">
          {isArabic ? "زوايا النيتشات الفرعية منخفضة المنافسة (Sub-Niche Opportunities)" : "Low-Competition Sub-Niche Angles"}
        </h4>
        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-extrabold border border-emerald-500/30">
          5X LESS COMPETITION
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {subNiches.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-col justify-between space-y-2 text-xs"
          >
            <div>
              <div className="flex items-center justify-between font-bold text-slate-200 mb-1">
                <span className="text-emerald-400">{isArabic ? item.angleArabic : item.angle}</span>
                <span className="text-[10px] text-slate-500 font-mono">#{idx + 1}</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed mb-2">
                {isArabic ? item.reasoningArabic : item.reasoning}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <span className="bg-slate-900 px-2 py-1 rounded font-mono text-slate-300 text-[11px] truncate max-w-[170px]">
                {item.targetTag}
              </span>
              <button
                onClick={() => handleCopyTag(item.targetTag, idx)}
                className="px-2 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded border border-emerald-500/30 flex items-center gap-1 font-semibold transition shrink-0"
              >
                {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedIndex === idx ? (isArabic ? "تم" : "Copied") : (isArabic ? "نسخ" : "Copy")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
