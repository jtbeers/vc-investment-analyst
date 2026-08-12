// Strict JSON Output format required by user prompt
export type MemoRecommendation = 'Pass' | 'Monitor' | 'Escalate to Partner';

export interface PreICMemo {
  company_name: string;
  thesis_fit: boolean;
  recommendation: MemoRecommendation;
  conviction_score: number; // Integer 1-10
  scientific_validation: string;
  market_reality_check: string;
  bull_case: string; // 2-sentence summary
  bear_case: string; // 2-sentence summary
  red_flags: string[];
  information_gaps: string[];

  // Extended metadata for UI rendering & auditing
  thesis_fit_reason?: string;
  cited_arxiv_papers?: ArxivPaper[];
  market_comps?: MarketComp[];
  founder_dynamics_summary?: string;
  traction_moat_summary?: string;
}

export interface FundThesis {
  fund_name: string;
  stage: string; // e.g. 'Seed' or 'Pre-Seed' or 'Series A'
  sectors: string[]; // e.g. ['AI/DeepTech', 'Biotech', 'SaaS']
  min_check_size: number; // e.g. 500000 ($500k)
  max_check_size: number; // e.g. 3000000 ($3M)
  geo_mandates: string[]; // e.g. ['North America', 'Europe', 'Global']
  target_irr_multiple: number; // e.g. 10x
}

export interface StartupData {
  company_name: string;
  stage: string;
  sector: string;
  ask_amount: number;
  valuation_ask: number;
  geography: string;
  executive_summary: string;
  core_technology_claims: string;
  tam_claim_billions: number;
  revenue_arr: number;
  active_users?: number;
  team_background: string;
  co_founder_balance: string; // e.g. "Tech (ex-DeepMind) + Commercial (ex-Stripe)"
  raw_transcript_deck_text: string;
}

export interface ArxivPaper {
  id: string;
  title: string;
  authors: string[];
  published: string;
  summary: string;
  pdfUrl: string;
  relevanceScore?: number;
}

export interface MarketComp {
  symbol: string;
  name: string;
  marketCapBillions: number;
  evToRevenueMultiple: number;
  peRatio: number;
  sector: string;
  incumbentStatus: string;
}

export interface DualAIEvaluation {
  input_diligence: {
    quality_score: number; // 1-100
    claims_extracted: string[];
    potential_biases_detected: string[];
    arxiv_query_terms: string[];
    yahoo_finance_tickers: string[];
    timestamp: string;
  };
  output_audit: {
    rigor_score: number; // 1-100
    schema_valid: boolean;
    bull_case_sentences: number;
    bear_case_sentences: number;
    hallucination_check_pass: boolean;
    critic_notes: string;
    auditor_model: string;
    timestamp: string;
  };
}

export interface DiligenceResult {
  memo: PreICMemo;
  dual_ai_eval: DualAIEvaluation;
  raw_json_string: string;
  execution_time_ms: number;
  model_used: string;
}
