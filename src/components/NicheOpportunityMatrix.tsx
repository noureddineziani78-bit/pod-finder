import React from "react";
import { Gauge, ShieldCheck, Flame, Compass, Sparkles, AlertCircle } from "lucide-react";
import { OpportunityScoreBreakdown } from "../types";

interface Props {
  score?: number;
  breakdown?: OpportunityScoreBreakdown;
  seasonality?: "Evergreen" | "Seasonal Peak" | "Emerging Flash Trend";
  seasonalityArabic?: string;
  isArabic: boolean;
}

export const NicheOpportunityMatrix: React.FC<Props> = ({
  score = 88,
  breakdown,
  seasonality = "Evergreen",
  seasonalityArabic = "دائم الرواج (Evergreen)",
  isArabic
}) => {
  const defaultBreakdown: OpportunityScoreBreakdown = breakdown || {
    demandIndex: 92,
    visualMomentum: 88,
    podMarketActivity: 85,
    competitionScore: 80,
    ipSafetyScore: 100
  };

  const getScoreColor = (val: number) => {
    if (val >= 90) return "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
    if (val >= 75) return "text-amber-400 border-amber-500/30 bg-amber-500/10";
    return "text-rose-400 border-rose-500/30 bg-rose-500/10";
  };

  const getBarColor = (val: number) => {
    if (val >= 90) return "bg-emerald-500";
    if (val >= 75) return "bg-amber-500";
    return "bg-rose-500";
  };

  const getSeasonalityBadge = () => {
    switch (seasonality) {
      case "Seasonal Peak":
        return {
          icon: <Flame className="w-3.5 h-3.5 text-orange-400" />,
          label: isArabic ? seasonalityArabic : "Seasonal Peak",
          color: "bg-orange-500/20 text-orange-300 border-orange-500/30"
        };
      case "Emerging Flash Trend":
        return {
          icon: <Sparkles className="w-3.5 h-3.5 text-purple-400" />,
          label: isArabic ? seasonalityArabic : "Emerging Flash Trend",
          color: "bg-purple-500/20 text-purple-300 border-purple-500/30"
        };
      default:
        return {
          icon: <Compass className="w-3.5 h-3.5 text-teal-400" />,
          label: isArabic ? seasonalityArabic : "Evergreen Niche",
          color: "bg-teal-500/20 text-teal-300 border-teal-500/30"
        };
    }
  };

  const seasonBadge = getSeasonalityBadge();

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-amber-400" />
          <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            {isArabic ? "مؤشر الفرصة التجارية للنيتش (0-100)" : "5-Factor Niche Opportunity Score"}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-semibold ${seasonBadge.color}`}>
            {seasonBadge.icon}
            {seasonBadge.label}
          </span>

          <div className={`px-3 py-1 rounded-lg border font-mono font-extrabold text-sm flex items-center gap-1.5 ${getScoreColor(score)}`}>
            <span>{score}</span>
            <span className="text-xs font-normal text-slate-400">/100</span>
          </div>
        </div>
      </div>

      {/* 5-Factor Breakdown Bars */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
        {/* Factor 1: Demand */}
        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="font-medium">{isArabic ? "طلب Google/Amazon" : "Search Demand"}</span>
            <span className="font-mono font-bold text-slate-100">{defaultBreakdown.demandIndex}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(defaultBreakdown.demandIndex)}`}
              style={{ width: `${defaultBreakdown.demandIndex}%` }}
            />
          </div>
        </div>

        {/* Factor 2: Visual Momentum */}
        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="font-medium">{isArabic ? "زخم Pinterest/Etsy" : "Visual Momentum"}</span>
            <span className="font-mono font-bold text-slate-100">{defaultBreakdown.visualMomentum}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(defaultBreakdown.visualMomentum)}`}
              style={{ width: `${defaultBreakdown.visualMomentum}%` }}
            />
          </div>
        </div>

        {/* Factor 3: POD Market Activity */}
        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="font-medium">{isArabic ? "نشاط Redbubble/TeePublic" : "POD Activity"}</span>
            <span className="font-mono font-bold text-slate-100">{defaultBreakdown.podMarketActivity}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(defaultBreakdown.podMarketActivity)}`}
              style={{ width: `${defaultBreakdown.podMarketActivity}%` }}
            />
          </div>
        </div>

        {/* Factor 4: Low Competition Advantage */}
        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="font-medium">{isArabic ? "ميزة انخفاض المنافسة" : "Low Competition"}</span>
            <span className="font-mono font-bold text-slate-100">{defaultBreakdown.competitionScore}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(defaultBreakdown.competitionScore)}`}
              style={{ width: `${defaultBreakdown.competitionScore}%` }}
            />
          </div>
        </div>

        {/* Factor 5: IP Safety Score */}
        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="font-medium">{isArabic ? "سلامة الحقوق (IP Safety)" : "IP Safety"}</span>
            <span className="font-mono font-bold text-emerald-400">{defaultBreakdown.ipSafetyScore}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(defaultBreakdown.ipSafetyScore)}`}
              style={{ width: `${defaultBreakdown.ipSafetyScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
