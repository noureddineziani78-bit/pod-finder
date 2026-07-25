import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  Award, 
  Tag, 
  Shirt, 
  FileText, 
  Sparkles, 
  AlertTriangle,
  Info
} from "lucide-react";

interface Props {
  cleanListingTitle: string;
  teepublicMainTag?: string;
  teepublicMainTagArabic?: string;
  teepublicSupportingTags?: string[];
  tags: string[];
  description: string;
  aiImagePrompt?: string;
  teepublicScore?: number;
  teepublicVerdict?: string;
  teepublicVerdictArabic?: string;
  redbubbleScore?: number;
  redbubbleVerdict?: string;
  redbubbleVerdictArabic?: string;
  isArabic: boolean;
}

export const TeePublicOptimizer: React.FC<Props> = ({
  cleanListingTitle,
  teepublicMainTag,
  teepublicMainTagArabic: _teepublicMainTagArabic,
  teepublicSupportingTags,
  tags,
  description,
  aiImagePrompt,
  teepublicScore = 96,
  teepublicVerdict: _teepublicVerdict = "High suitability for TeePublic graphic tee buyers",
  teepublicVerdictArabic: _teepublicVerdictArabic = "مناسبة عالية جداً لجمهور تيشيرتات تي بابليك",
  redbubbleScore = 94,
  redbubbleVerdict: _redbubbleVerdict = "High demand across stickers, apparel, and home decor",
  redbubbleVerdictArabic: _redbubbleVerdictArabic = "طلب مرتفع على الملصقات والملابس وديكور المنزل",
  isArabic
}) => {
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedSupporting, setCopiedSupporting] = useState(false);
  const [copiedTitle, setCopiedTitle] = useState(false);
  const [copiedDesc, setCopiedDesc] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [matureContent, setMatureContent] = useState("No");
  const [selectedAlbum, setSelectedAlbum] = useState("No Available Albums");

  const handleMatureChange = (value: string) => {
    setMatureContent(value);
  };

  const mainTag = teepublicMainTag || (tags.length > 0 ? tags[0] : "Retro");
  
  // Format supporting tags: max 15 tags
  const supportingList = teepublicSupportingTags && teepublicSupportingTags.length > 0
    ? teepublicSupportingTags
    : tags.slice(1, 15);

  const supportingString = supportingList.join(", ");

  const optimizedPrompt = aiImagePrompt
    ? `${aiImagePrompt} --ar 3:4 --v 6.0 --no background, mockups`
    : `High-resolution transparent PNG vector graphic of '${cleanListingTitle}'. Isolated on transparent background, vibrant high-contrast colors, sharp lines, professional t-shirt print graphic, 5000x5500 pixels 300 DPI, no background --ar 3:4`;

  const handleCopyMain = () => {
    navigator.clipboard.writeText(mainTag);
    setCopiedMain(true);
    setTimeout(() => setCopiedMain(false), 2000);
  };

  const handleCopySupporting = () => {
    navigator.clipboard.writeText(supportingString);
    setCopiedSupporting(true);
    setTimeout(() => setCopiedSupporting(false), 2000);
  };

  const handleCopyTitle = () => {
    navigator.clipboard.writeText(cleanListingTitle);
    setCopiedTitle(true);
    setTimeout(() => setCopiedTitle(false), 2000);
  };

  const handleCopyDesc = () => {
    navigator.clipboard.writeText(description);
    setCopiedDesc(true);
    setTimeout(() => setCopiedDesc(false), 2000);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(optimizedPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const titleWordCount = cleanListingTitle.trim().split(/\s+/).length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 md:p-6 space-y-6 text-slate-200">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
            <Shirt className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-100 text-base flex items-center gap-2">
              {isArabic ? "محاكي رفع التصميم الرسمي لـ TeePublic" : "Official TeePublic Listing & Design Simulator"}
              <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-extrabold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                ARTISAN READY
              </span>
            </h4>
            <p className="text-xs text-slate-400">
              {isArabic 
                ? "مطابق بنسبة 100% لنظام واجهة TeePublic الرسمية مع فحص دقة الملف والدعم الكامل لـ 1 Main Tag" 
                : "Exact replica of TeePublic's uploader interface (Title, Main Tag, Supporting Tags, Apparel Grid & DPI Specs)"}
            </p>
          </div>
        </div>

        {/* Dual Platform Suitability Scores */}
        <div className="flex items-center gap-2 text-xs">
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-yellow-500/30 flex items-center gap-1.5">
            <span className="text-yellow-400 font-bold">TeePublic Artisan Match:</span>
            <span className="font-mono font-extrabold text-emerald-400 text-sm">{teepublicScore}%</span>
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-1.5">
            <span className="text-red-400 font-bold">Redbubble Match:</span>
            <span className="font-mono font-extrabold text-emerald-400 text-sm">{redbubbleScore}%</span>
          </div>
        </div>
      </div>

      {/* 1. Official TeePublic File Requirements Yellow Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-xs text-amber-200 space-y-1">
        <div className="flex items-center gap-2 font-bold text-amber-300">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            {isArabic ? "متطلبات أبعاد وحجم الملف الخاصة بـ TeePublic:" : "TeePublic File Requirements & DPI Guidelines:"}
          </span>
        </div>
        <p className="text-slate-300 text-[11px] leading-relaxed">
          {isArabic
            ? "ملف PNG شفاف عالي الدقة بـ 150DPI كحد أدنى (الحد الأدنى 1500px × 1995px). لتفعيل جميع المنتجات والستائر (Tapestries)، يجب أن يكون حجم الملف 5000px × 5500px على الأقل."
            : "High-resolution transparent .PNG at 150DPI minimum (at least 1500px by 1995px). To enable all products including Tapestries, your file must be at least 5000px by 5500px."}
        </p>
      </div>

      {/* 2. Official TeePublic Uploader Form Grid */}
      <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-bold text-slate-300">
          <span className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-yellow-400" />
            {isArabic ? "1. حقول معلومات الليستنج (TeePublic Metadata Fields)" : "1. Listing Metadata Fields"}
          </span>
          <span className="text-slate-500 font-mono text-[11px]">TeePublic Form Standard</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Column 1: Title, Description, Album */}
          <div className="space-y-3">
            {/* Design Title */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <label className="font-semibold text-slate-200 flex items-center gap-1">
                  <span>{isArabic ? "عنوان التصميم (Design Title)" : "Design Title"}</span>
                  <span className="text-rose-400">*</span>
                </label>
                <button
                  onClick={handleCopyTitle}
                  className="text-yellow-400 hover:text-yellow-300 flex items-center gap-1 text-[11px] font-semibold transition"
                >
                  {copiedTitle ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedTitle ? (isArabic ? "تم النسخ" : "Copied") : (isArabic ? "نسخ" : "Copy Title")}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={cleanListingTitle}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 font-medium text-slate-100 focus:outline-none focus:border-yellow-500/50"
              />
              <p className="text-[10px] text-slate-400">
                {isArabic ? "Give your design a name! (يفضل أن يتكون من 4 إلى 8 كلمات وصفية)" : "Give your design a name! (Optimal 4-8 concise descriptive words)"}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <label className="font-semibold text-slate-200">{isArabic ? "الوصف (Description)" : "Description"}</label>
                <button
                  onClick={handleCopyDesc}
                  className="text-yellow-400 hover:text-yellow-300 flex items-center gap-1 text-[11px] font-semibold transition"
                >
                  {copiedDesc ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedDesc ? (isArabic ? "تم النسخ" : "Copied") : (isArabic ? "نسخ" : "Copy Desc")}
                </button>
              </div>
              <textarea
                rows={3}
                readOnly
                value={description}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-yellow-500/50 leading-relaxed text-xs"
              />
              <p className="text-[10px] text-slate-400">
                {isArabic ? "Describe your design in a short sentence or two!" : "Describe your design in a short sentence or two!"}
              </p>
            </div>

            {/* Album Dropdown */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">{isArabic ? "الألبوم / المجموعة (Album)" : "Album / Collection"}</label>
              <select
                value={selectedAlbum}
                onChange={(e) => setSelectedAlbum(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-300 focus:outline-none"
              >
                <option value="No Available Albums">No Available Albums</option>
                <option value="Vintage Sports">Vintage Sports</option>
                <option value="Funny Quotes">Funny Quotes</option>
                <option value="Pop Culture">Pop Culture</option>
              </select>
            </div>
          </div>

          {/* Column 2: Main Tag, Supporting Tags, Mature Content */}
          <div className="space-y-3">
            {/* Main Tag */}
            <div className="space-y-1 bg-yellow-500/5 p-3 rounded-lg border border-yellow-500/30">
              <div className="flex items-center justify-between">
                <label className="font-bold text-yellow-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>{isArabic ? "الوسم الرئيسي (Main Tag)" : "Main Tag"}</span>
                  <span className="text-rose-400">*</span>
                </label>
                <button
                  onClick={handleCopyMain}
                  className="px-2 py-0.5 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 rounded border border-yellow-500/30 flex items-center gap-1 font-semibold text-[11px] transition"
                >
                  {copiedMain ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedMain ? (isArabic ? "تم النسخ" : "Copied") : (isArabic ? "نسخ" : "Copy Main Tag")}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={mainTag}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 font-mono font-bold text-yellow-300 text-sm focus:outline-none"
              />
              <p className="text-[10px] text-yellow-200/80 leading-tight">
                {isArabic
                  ? "What (1) tag would I search to find your design? (أهم وسم لتصدر محرك بحث TeePublic)"
                  : "What (1) tag would I search to find your design? (Crucial for TeePublic search ranking)"}
              </p>
            </div>

            {/* Supporting Tags */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <label className="font-semibold text-slate-200 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-blue-400" />
                  <span>{isArabic ? "الوسوم المسانده (Supporting Tags)" : "Supporting Tags"}</span>
                  <span className="text-slate-500 text-[10px]">({supportingList.length}/15)</span>
                </label>
                <button
                  onClick={handleCopySupporting}
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-[11px] font-semibold transition"
                >
                  {copiedSupporting ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedSupporting ? (isArabic ? "تم النسخ" : "Copied") : (isArabic ? "نسخ الكل" : "Copy Supporting Tags")}
                </button>
              </div>
              <textarea
                rows={3}
                readOnly
                value={supportingString}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 focus:outline-none leading-relaxed"
              />
              <p className="text-[10px] text-slate-400">
                {isArabic
                  ? "What other relevant tags would customers use? (مفصولة بفواصل)"
                  : "What other relevant tags would customers use to find your design? Use commas to separate tags."}
              </p>
            </div>

            {/* Mature Content Check */}
            <div className="space-y-2 pt-1 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-200 text-[11px] block">
                  {isArabic
                    ? "هل يحتوي التصميم على محتوى للبالغين (Mature Content)؟"
                    : "Does this design contain Mature Content, such as nudity or other adult themes?"}
                </label>
                <span className="text-[10px] text-yellow-400 font-bold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                  TeePublic Policy
                </span>
              </div>

              <div className="flex items-center gap-5 text-xs">
                <label className="flex items-center gap-1.5 text-slate-300 font-semibold cursor-pointer">
                  <input
                    type="radio"
                    name="mature"
                    value="Yes"
                    checked={matureContent === "Yes"}
                    onChange={() => handleMatureChange("Yes")}
                    className="accent-amber-500 w-4 h-4"
                  />
                  <span className={matureContent === "Yes" ? "text-amber-400 font-bold" : ""}>Yes (Mature)</span>
                </label>
                <label className="flex items-center gap-1.5 text-slate-300 font-semibold cursor-pointer">
                  <input
                    type="radio"
                    name="mature"
                    value="No"
                    checked={matureContent === "No"}
                    onChange={() => handleMatureChange("No")}
                    className="accent-amber-500 w-4 h-4"
                  />
                  <span className={matureContent === "No" ? "text-emerald-400 font-bold" : ""}>No (Safe for all audiences)</span>
                </label>
              </div>

              {/* Policy Explanation Accordion/Box */}
              <div className="mt-2 bg-slate-950 p-2.5 rounded border border-slate-800 text-[11px] space-y-1.5 text-slate-300">
                <div className="flex items-start gap-1.5 text-amber-300 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    {isArabic ? "ما هو المحتوى الخاص بالبالغين (Mature Content)؟" : "What is Mature Content?"}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  {isArabic
                    ? "يشمل الأعمال التي تحتوي على العري، الدماء، الأسلحة، الكحول، المخدرات، العنف، الألفاظ البالغة، والمواضيع المشابهة التي لا تناسب الأطفال."
                    : "Refers to works containing nudity, blood, guns, alcohol, drugs, violence, adult language, profane/suggestive themes, or other non-child-friendly content."}
                </p>
                <div className="pt-1 border-t border-slate-800 text-[10px] text-slate-300 space-y-1">
                  <p>
                    <strong className="text-emerald-400">
                      {isArabic ? "تأثير التفعيل (Marketplace Filter):" : "Visibility & Safety:"}
                    </strong>{" "}
                    {isArabic
                      ? "يضمن عرض العمل فقط للمستخدمين الذين يختارون تصفح محتوى البالغين، ويمنع نهائياً ظهور التصميم على ملابس الأطفال (Kids Apparel)."
                      : "Ensures work is only visible to opt-in viewers and automatically blocks the design from appearing on children's clothing line."}
                  </p>
                  <p>
                    <strong className="text-rose-400">
                      {isArabic ? "عقوبة عدم الالتزام:" : "Policy Enforcement:"}
                    </strong>{" "}
                    {isArabic
                      ? "عدم تصنيف المحتوى بدقة قد يؤدي إلى فرض قيود على الحساب (Account Restriction) أو إغلاقه نهائياً (Account Closure)."
                      : "Failure to mark mature content correctly may result in immediate account restriction, Apprentice tier downgrade, or store closure."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Res AI Image Generator Prompt for TeePublic */}
      <div className="bg-slate-950 p-4 rounded-xl border border-yellow-500/30 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <h5 className="font-bold text-yellow-300 text-xs uppercase tracking-wider">
              {isArabic
                ? "برومبت الذكاء الاصطناعي الخاص بإنشاء تصميم مخصص لـ TeePublic (5000x5500px 300DPI Transparent)"
                : "TeePublic Optimized AI Image Generator Prompt (Transparent Vector)"}
            </h5>
          </div>

          <button
            onClick={handleCopyPrompt}
            className="px-3 py-1 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 rounded-lg border border-yellow-500/30 flex items-center gap-1.5 font-bold text-xs transition"
          >
            {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedPrompt ? (isArabic ? "تم نسخ البرومبت!" : "Copied Prompt!") : (isArabic ? "نسخ البرومبت" : "Copy AI Prompt")}
          </button>
        </div>

        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-slate-200 leading-relaxed max-h-28 overflow-y-auto">
          {optimizedPrompt}
        </div>

        <p className="text-[11px] text-slate-400">
          {isArabic
            ? "الصق هذا البرومبت المجهز في Midjourney أو ChatGPT (DALL-E 3) للحصول على تصميم شفاف عالي التباين جاهز للطباعة المباشرة على تيشيرتات TeePublic بدون خلفية."
            : "Copy this prompt directly into Midjourney, SeaArt, or ChatGPT (DALL-E 3) to generate a high-contrast transparent PNG design ready for TeePublic."}
        </p>
      </div>
    </div>
  );
};

