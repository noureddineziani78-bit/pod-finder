import React from "react";
import { Award, ShieldAlert, CheckCircle2, Tag, BookOpen, AlertTriangle, HelpCircle, Layers, ArrowRightLeft } from "lucide-react";

interface Props {
  isArabic: boolean;
}

export const TeePublicGuide: React.FC<Props> = ({ isArabic }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6 text-slate-200">
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-100">
              {isArabic ? "دليل الاحتراف والتأهل لحسابات Artisan في TeePublic" : "TeePublic Artisan Tier & Account Protection Masterclass"}
            </h3>
            <p className="text-xs text-slate-400">
              {isArabic ? "استراتيجية تفادي حظر الحسابات وفهم خوارزميات Redbubble و TeePublic" : "Strategic guide to account preservation, Artisan tier ranking, and trademark defense"}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table: Redbubble vs TeePublic */}
      <div className="space-y-3">
        <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
          {isArabic ? "مقارنة الجوهر بين Redbubble و TeePublic" : "Core Differences: Redbubble vs TeePublic"}
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-slate-300 border border-slate-800 rounded-lg overflow-hidden">
            <thead className="bg-slate-950 text-slate-200 uppercase font-bold text-[11px] border-b border-slate-800">
              <tr>
                <th className="p-3 text-left">{isArabic ? "المعيار" : "Feature"}</th>
                <th className="p-3 text-left text-red-400">Redbubble</th>
                <th className="p-3 text-left text-yellow-400">TeePublic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-900/60">
              <tr>
                <td className="p-3 font-semibold text-slate-100">{isArabic ? "طبيعة المبيعات" : "Primary Product"}</td>
                <td className="p-3 text-slate-300">{isArabic ? "ملصقات، ديكور منزل، هدايا وأغطية هواتف" : "Stickers, Phone Cases, Home Decor"}</td>
                <td className="p-3 text-slate-300 font-semibold text-yellow-300">{isArabic ? "تيشيرتات وملابس جرافيك (Graphic Tees)" : "Graphic T-Shirts & Apparel Focus"}</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-100">{isArabic ? "نظام الوسوم (Tags)" : "Tagging System"}</td>
                <td className="p-3 text-slate-300">{isArabic ? "15 وسم متساوية في القوة" : "Up to 15-50 tags equally weighted"}</td>
                <td className="p-3 text-slate-300 font-semibold text-yellow-300">{isArabic ? "1 وسم رئيسي (Main Tag) + 15 وسماً مسانداً" : "1 Primary Main Tag + 15 Supporting Tags"}</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-100">{isArabic ? "تصنيف الحسابات" : "Account Tier System"}</td>
                <td className="p-3 text-slate-300">{isArabic ? "Standard, Premium, Pro" : "Standard, Premium, Pro"}</td>
                <td className="p-3 text-slate-300 font-semibold text-yellow-300">{isArabic ? "Artisan (أرباح مرتفعة) مقابل Apprentice (محدودة)" : "Artisan Tier (Higher Margins) vs Apprentice Tier"}</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-100">{isArabic ? "مراجعة الحسابات والتصاميم" : "Account & IP Review"}</td>
                <td className="p-3 text-slate-300">{isArabic ? "فحص آلي في البداية مع بلاغات DMCA" : "Automated algorithms + DMCA takedowns"}</td>
                <td className="p-3 text-slate-300 font-semibold text-yellow-300">{isArabic ? "مراجعة بشرية ودقيقة للمتجر الجديد؛ أي مخالفة قد تغلق الحساب" : "Strict manual review of new stores; zero tolerance for IP strikes"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4 Pillars for TeePublic Artisan Status */}
      <div className="space-y-3">
        <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <Award className="w-4 h-4 text-yellow-400" />
          {isArabic ? "القواعد الـ 4 الذهبية لنيل تصنيف Artisan في TeePublic" : "4 Pillars to Unlock TeePublic Artisan Status"}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>1. {isArabic ? "جودة تصميم عالية بدون بكسلة" : "High Vector Art Quality"}</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "ارفع تصاميمك بدقة لا تقل عن 4500x5400 بكسل بخلفيات شفافة. تجنب الصور المصغرة المكسورة أو الرسوم منخفضة الدقة."
                : "Upload transparent PNGs at minimum 4500x5400px at 300 DPI. Avoid low-resolution raster graphics."}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>2. {isArabic ? "فحص حقوق الملكية (Zero IP Strikes)" : "Strict Zero-IP-Strike Record"}</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "تقوم TeePublic بمراجعة التصاميم بعناية. لا ترفع أبداً علامات مشهورة، أفلام، أو شخصيات بدون ترخيص رسمياً."
                : "TeePublic manually audits stores. A single trademark or brand copyright infringement will downgrade your account to Apprentice."}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>3. {isArabic ? "اختيار الوسم الرئيسي بدقة (Main Tag Precision)" : "Primary Main Tag Precision"}</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "اختر الكلمة الأكثر دقة في خانة Main Tag. محرك بحث TeePublic يعتمد 80% من ترتيبه على هذا الوسم الوحيد."
                : "Your Main Tag defines 80% of your search index authority. Use your exact primary keyword without filler words."}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>4. {isArabic ? "استهداف النيتشات الفرعية (Sub-Niche Focus)" : "Sub-Niche Sales Velocity"}</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "ركز على النيتشات المحددة مثل (Pickleball Nurse) للحصول على مبيعات سريعة تُكسب متجرك تقييماً مرتفعاً."
                : "Target specific sub-niches to gain early sales velocity, which signals high market value to TeePublic curators."}
            </p>
          </div>
        </div>
      </div>

      {/* Mature Content Policy Compliance Section */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
        <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          {isArabic ? "دليل سياسة المحتوى الخاص بالبالغين (Mature Content Policy) لحماية الحساب" : "TeePublic Mature Content Policy & Account Protection Guidelines"}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
            <span className="font-bold text-amber-300 block">
              1. {isArabic ? "تعريف المحتوى (What Qualifies?)" : "1. What Qualifies as Mature Content?"}
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "أي عمل يحتوي على العري، الدماء، الأسلحة، الكحول، المخدرات، العنف، الإيحاءات أو الألفاظ الخاصة بالبالغين."
                : "Works containing nudity, blood, guns, alcohol, drugs, violence, adult language, profane or suggestive themes."}
            </p>
          </div>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
            <span className="font-bold text-emerald-400 block">
              2. {isArabic ? "الحماية وتصفية السوق" : "2. Market Filtering & Kids Protection"}
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "تحديد المحتوى كـ Mature يضمن عرضه فقط للمشترين الراشدين البالغين ويمنع نهائياً طباعة التصميم على ملابس الأطفال."
                : "Marking mature content ensures it only appears to opt-in adult buyers and automatically excludes it from children's apparel."}
            </p>
          </div>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
            <span className="font-bold text-rose-400 block">
              3. {isArabic ? "مراجعة المحفظة والعقوبات" : "3. Portfolio Audits & Account Risks"}
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {isArabic
                ? "توجب TeePublic مراجعة التصاميم القديمة بانتظام وتصنيفها عبر Edit Work. عدم الالتزام يؤدي لتنزيل الحساب لـ Apprentice أو الإغلاق."
                : "Artists are required to audit portfolios periodically. Failure to flag mature works leads to account restrictions or permanent closure."}
            </p>
          </div>
        </div>
      </div>

      {/* Trademark Warning Alert Box */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 flex items-start gap-3 text-xs text-amber-200">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-amber-300">
            {isArabic ? "تحذير هام بخصوص الحقوق لحماية حسابك من الإغلاق:" : "Crucial IP Account Security Warning:"}
          </span>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            {isArabic
              ? "إذا كانت استراتيجيتك تعتمد على استغلال الترندات السريعة المرتبطة بعلامات تجارية، أفلام، أو شخصيات مشهورة، تجنب رفعها على TeePublic نهائياً. استخدم فاحص الحقوق المدمج في التطبيق قبل نشر أي تصميم لحماية حسابك."
              : "If your strategy targets fast pop-culture trends involving licensed movies, bands, or celebrities, do NOT upload them to TeePublic. Always utilize our automated Deep IP Scanner before listing."}
          </p>
        </div>
      </div>
    </div>
  );
};
