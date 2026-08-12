import type { FundThesis, StartupData } from '../types/vc';

export const DEFAULT_FUND_THESIS: FundThesis = {
  fund_name: "Apex Frontier Ventures Fund II",
  stage: "Seed",
  sectors: ["AI/DeepTech", "Biotech", "Enterprise SaaS", "Quantum Computing"],
  min_check_size: 500000, // $500,000
  max_check_size: 3000000, // $3,000,000
  geo_mandates: ["North America", "Europe"],
  target_irr_multiple: 20
};

export const SAMPLE_STARTUPS: { id: string; label: string; tag: string; data: StartupData }[] = [
  {
    id: "quantum-flow",
    label: "QuantumFlow AI",
    tag: "DeepTech / Quantum - High Conviction",
    data: {
      company_name: "QuantumFlow AI",
      stage: "Seed",
      sector: "AI/DeepTech",
      ask_amount: 2500000,
      valuation_ask: 15000000,
      geography: "Europe",
      executive_summary: "QuantumFlow AI develops tensor-network accelerated emulation software for sub-nanometer molecular dynamics, enabling pharma giants to simulate drug-target interactions 1,000x faster than traditional GPU clusters without requiring noisy quantum hardware.",
      core_technology_claims: "Proprietary tensor network contractions combined with neural implicit field solvers. Claims O(N log N) scaling vs standard O(N^3) density matrix operations, supported by 3 recent preprints by the founding team.",
      tam_claim_billions: 28.5,
      revenue_arr: 650000,
      active_users: 14, // 14 enterprise pilot contracts
      team_background: "Co-founded by Dr. Elena Vance (ex-DeepMind Quantum lead, PhD Cambridge) and Marcus Thorne (ex-ASML Sr VP Commercial Strategy). 5 PhDs on the technical team.",
      co_founder_balance: "Ideal 50/50 split: World-class Quantum Physics PhD + Veteran Semiconductor Enterprise Sales VP.",
      raw_transcript_deck_text: `Pitch Deck Highlights:
- Solves the bottleneck in computational chemistry for novel antibiotic discovery.
- 14 paid enterprise pilot contracts ($45k average contract value) with Tier-1 European biopharma companies.
- 3 granted USPTO patents filed on Matrix Product State compression algorithms.
- Burn rate: $65k/mo, 18 months of runway remaining.
- Seeking $2.5M Seed round led by specialized DeepTech funds to expand sales team in Boston & Zurich.`
    }
  },
  {
    id: "wrapper-docs",
    label: "WrapperDocs AI",
    tag: "SaaS - Overvalued / Low Moat",
    data: {
      company_name: "WrapperDocs AI",
      stage: "Series A",
      sector: "Enterprise SaaS",
      ask_amount: 6000000,
      valuation_ask: 60000000,
      geography: "North America",
      executive_summary: "WrapperDocs AI provides an intuitive chat interface over internal enterprise PDF documents using vector search embeddings and Large Language Model fine-tuning.",
      core_technology_claims: "Claims proprietary 'Hyper-RAG architecture' with sub-second retrieval accuracy over 10M+ documents. Built on top of public OpenAI GPT-4o APIs and Pinecone vector databases.",
      tam_claim_billions: 85.0,
      revenue_arr: 420000,
      active_users: 1200,
      team_background: "Co-founded by two recent BS CS graduates from a 12-week coding bootcamp. Minimal prior enterprise domain expertise.",
      co_founder_balance: "Skewed towards junior engineering. No senior enterprise sales, compliance, or cybersecurity leads.",
      raw_transcript_deck_text: `Pitch Deck Highlights:
- 'Revolutionary AI PDF search platform' with 200% MoM user growth.
- Asking for $60M valuation ($6M check size) based on 100x ARR multiple expectation.
- Relies completely on OpenAI API endpoints with zero proprietary model weights or patented hardware/software IP.
- Churn rate is 8.5% monthly among self-serve SMB tier. High customer acquisition cost (CAC).
- Microsoft Copilot, Notion AI, and Google Workspace are releasing identical native features natively for free.`
    }
  },
  {
    id: "bioneura-therapeutics",
    label: "BioNeura Therapeutics",
    tag: "Biotech / Synthetic Bio - Strong Science",
    data: {
      company_name: "BioNeura Therapeutics",
      stage: "Seed",
      sector: "Biotech",
      ask_amount: 3000000,
      valuation_ask: 18000000,
      geography: "Europe",
      executive_summary: "BioNeura Therapeutics utilizes generative protein models to design cell-penetrating peptide carriers that cross the Blood-Brain Barrier (BBB) for targeted neurodegenerative disease treatments.",
      core_technology_claims: "De novo generative peptide synthesis validated via in vitro primary human brain microvascular endothelial models. 3 patent applications filed.",
      tam_claim_billions: 42.0,
      revenue_arr: 1200000, // Grant funding & pharma co-development LOIs
      active_users: 3, // 3 Major pharma co-development partners
      team_background: "Led by Prof. Jean-Luc Moreau (Chair of Neurobiology at Sorbonne) and Dr. Sarah Jenkins (former Director of Business Development at Novartis).",
      co_founder_balance: "Strong synergy between elite academic PI and veteran pharma dealmaker.",
      raw_transcript_deck_text: `Pitch Deck Highlights:
- Successfully demonstrated 14x delivery efficiency across human BBB in organ-on-a-chip models.
- Pre-clinical animal trial data scheduled for Q4 2026.
- 3 major pharma co-development LOIs worth up to $12M in milestone payments.
- Cap table clean, founders own 78% equity.`
    }
  },
  {
    id: "finsphere-latam",
    label: "FinSphere Global",
    tag: "FinTech - Hard Pass (Geo & Check Size Failure)",
    data: {
      company_name: "FinSphere Global",
      stage: "Pre-Seed",
      sector: "FinTech",
      ask_amount: 15000000, // Asking $15M (Exceeds $3M max check)
      valuation_ask: 90000000,
      geography: "LATAM", // Out of North America / Europe mandate
      executive_summary: "FinSphere Global builds cross-border B2B settlement infrastructure connecting Latin American exporters to European supply chains using stablecoin rails.",
      core_technology_claims: "Smart contract payment routing engine deployed on Polygon and Solana.",
      tam_claim_billions: 120.0,
      revenue_arr: 95000,
      active_users: 45,
      team_background: "Former regional banking executives from Sao Paulo.",
      co_founder_balance: "Commercial heavy team, outsourced core blockchain development.",
      raw_transcript_deck_text: `Pitch Deck Highlights:
      - Asking for $15M check size for Pre-Seed stage company.
      - Operating exclusively in LATAM region (Brazil & Mexico).
      - Failed thesis criteria on both Geo Mandate (LATAM) and Max Check Size ($15M vs $3M cap).`
    }
  }
];
