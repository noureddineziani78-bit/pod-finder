export interface SeoKeywordItem {
  keyword: string;
  score: number;
  reason: string;
  reasonArabic: string;
}

export interface SeoKeywords {
  core: SeoKeywordItem[];
  buyerIntent: SeoKeywordItem[];
  style: SeoKeywordItem[];
  related: SeoKeywordItem[];
  longTail: SeoKeywordItem[];
}

export interface SubNicheAngle {
  angle: string;
  angleArabic: string;
  targetTag: string;
  reasoning: string;
  reasoningArabic: string;
}

export interface OpportunityScoreBreakdown {
  demandIndex: number; // Google + Amazon demand (0-100)
  visualMomentum: number; // Pinterest + Etsy virality (0-100)
  podMarketActivity: number; // Redbubble + TeePublic POD active volume (0-100)
  competitionScore: number; // Low = 90, Med = 65, High = 35
  ipSafetyScore: number; // Safe = 100, Needs Attention = 70, Warning = 20
}

export interface TrendIdea {
  id: number;
  title: string;
  titleArabic: string;
  niche: string;
  nicheArabic: string;
  concept: string;
  conceptArabic: string;
  tags: string[];
  seoKeywords?: SeoKeywords;
  suggestedProducts: string[];
  suggestedProductsArabic: string[];
  competition: string;
  whyTrending: string;
  whyTrendingArabic: string;
  // New fields for US market, Trademark and Redbubble Listing Optimization
  cleanListingTitle: string;
  cleanListingTitleArabic: string;
  description: string;
  descriptionArabic: string;
  trademarkStatus: "Safe to Upload" | "Needs Attention" | "Trademark Warning";
  trademarkDetails: string;
  trademarkDetailsArabic: string;
  aiImagePrompt?: string;
  aiImagePromptArabic?: string;
  category?: string;

  // TeePublic Specific Fields & Artisan Tier Optimization
  teepublicScore?: number; // 0-100
  teepublicVerdict?: string;
  teepublicVerdictArabic?: string;
  redbubbleScore?: number; // 0-100
  redbubbleVerdict?: string;
  redbubbleVerdictArabic?: string;
  teepublicMainTag?: string;
  teepublicMainTagArabic?: string;
  teepublicSupportingTags?: string[];

  // 5-Factor Niche Commercial Opportunity Score (0-100)
  nicheOpportunityScore?: number;
  scoreBreakdown?: OpportunityScoreBreakdown;
  seasonality?: "Evergreen" | "Seasonal Peak" | "Emerging Flash Trend";
  seasonalityArabic?: string;

  // Trend Duration & Timeframe Velocity Classification
  trendDurationType?: "daily" | "weekly" | "monthly" | "yearly" | "seasonal";
  trendDurationText?: string;
  trendDurationTextArabic?: string;
  eventOccasionName?: string;

  // Sub-Niche Angles (3 actionable low-competition sub-niches)
  subNiches?: SubNicheAngle[];

  // Title Optimization Engine (Title A, Title B, Title C)
  titleA?: string;
  titleAArabic?: string;
  titleAScore?: number;
  titleAExplanation?: string;
  titleAExplanationArabic?: string;

  titleB?: string;
  titleBArabic?: string;
  titleBScore?: number;
  titleBExplanation?: string;
  titleBExplanationArabic?: string;

  titleC?: string;
  titleCArabic?: string;
  titleCScore?: number;
  titleCExplanation?: string;
  titleCExplanationArabic?: string;

  titleD?: string;
  titleDArabic?: string;
  titleDScore?: number;
  titleDExplanation?: string;
  titleDExplanationArabic?: string;

  titleE?: string;
  titleEArabic?: string;
  titleEScore?: number;
  titleEExplanation?: string;
  titleEExplanationArabic?: string;

  // Search details and sources
  sources?: GroundingSource[];
  searchVolume?: string;
  searchStrength?: number;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface TrademarkCheckResult {
  overallStatus: "Safe to Upload" | "Needs Attention" | "Trademark Warning";
  score: number;
  findings: Array<{
    term: string;
    risk: "Low" | "Medium" | "High";
    category: string;
    explanation: string;
    explanationArabic: string;
  }>;
  generalAdvice: string;
  generalAdviceArabic: string;
  usptoSearchTerms: string[];
}
