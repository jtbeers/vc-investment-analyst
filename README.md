# Venture Capital Investment Analyst Agent 🛡️📈

The **Venture Capital Investment Analyst Agent** is an autonomous AI diligence platform designed for early-stage venture funds, angel syndicates, and investment committees. It ingests startup pitch materials, decks, and financial models, then critically evaluates candidate companies against strict fund mandates and objective external data (real-time **arXiv** preprints and **Yahoo Finance** public market comparables).

Built with a **Dual-AI Evaluation Pipeline**, the agent analyzes input claims for completeness and hype before running multidimensional VC analysis, and subjects every candidate memo to a post-generation quality and schema rigor audit.

---

## 🌟 Key Features & Architecture

### 1. 🎯 Fund Thesis Mandate & Hard Pass Enforcement
- **Strict Mandate Controls**: Configure Fund Name, Stage (Pre-Seed, Seed, Series A, Series B), Sectors (AI/DeepTech, Biotech, Enterprise SaaS, Quantum), Check Size bounds ($500k - $3M default), and Geographic Mandates.
- **Immediate Hard Pass Directive**: Automatically evaluates thesis alignment first. If a candidate fails any thesis parameter (e.g. stage mismatch or out-of-mandate check size/geography), the agent outputs a **HARD PASS**, explains the exact parameter miss, and cleanly terminates deeper processing.

### 2. 📚 Real-Time arXiv Scientific & Tech Diligence
- Queries the **arXiv API** (`https://export.arxiv.org/api/query`) to cross-reference founder technology claims against academic literature.
- Evaluates whether the startup is pushing the scientific frontier (e.g. sub-nanometer molecular dynamics, tensor networks) or repackaging commoditized tech (e.g. thin prompt-engineering RAG wrappers).

### 3. 📈 Yahoo Finance Market Reality Check & Comps
- Fetches real-time market caps and revenue valuation multiples (P/S, P/E, EV/Rev) for sector incumbents (e.g., `NVDA`, `PLTR`, `PATH`, `MSFT`, `SNOW`, `DDOG`, `MRNA`, `NU`).
- Benchmarks founder Total Addressable Market (TAM) claims and valuation ask multiples against public market averages to detect valuation inflation.

### 4. 🧠 Dual-AI Evaluation Pipeline (Input & Output Smart Auditing)
- **Stage 1: AI Input Sanitizer**: Evaluates input completeness, flags founder hype terms ("game-changer", "revolutionary"), and extracts scientific query terms.
- **Stage 2: Core VC Analyst Agent**: Performs 5-framework diligence (Thesis Fit, Science & IP, Market Reality, Team Dynamics, Traction & Moat).
- **Stage 3: AI Output Critic & Rigor Auditor**: Audits candidate Pre-IC Screening Memos against JSON schema rules, verifies **bull_case** and **bear_case** are **exactly 2 concise sentences each**, and assigns an Output Rigor Score (1-100%).

### 5. 📑 Pre-IC Screening Memo & Visual Dashboard
Outputs standard JSON conforming to the prompt specification:
```json
{
  "company_name": "QuantumFlow AI",
  "thesis_fit": true,
  "recommendation": "Escalate to Partner",
  "conviction_score": 8,
  "scientific_validation": "Summary of academic checks via arXiv",
  "market_reality_check": "Summary of competitive landscape and Yahoo Finance public comps",
  "bull_case": "A 2-sentence summary of how this becomes a $1B+ company",
  "bear_case": "A 2-sentence summary of the most likely reason this company fails",
  "red_flags": ["List of critical risks or scientifically dubious claims"],
  "information_gaps": ["List of questions for founder meeting"]
}
```

### 6. 📄 Export & GitHub Sync
- **PDF Export**: Generate formatted Pre-IC Screening Memos as PDF via `jspdf` and `html2canvas`.
- **JSON Exporter**: Instant download of raw structured memo JSON.
- **GitHub Sync**: Push memo reports directly to your GitHub repository (`jtbeers/vc-investment-analyst`).

---

## 🛠️ Technology Stack & Model Routing

- **Frontend**: React 19 + TypeScript 6 + Vite 8
- **Styling**: Tailwind CSS v4 + Lucide React Icons
- **AI Models & API Keys**:
  - `VITE_GEMINI_API_KEY`: Gemini 2.0 Flash for multidimensional reasoning
  - `VITE_GROQ_API_KEY`: Groq `llama-3.3-70b-versatile` for ultra-fast completions
  - `VITE_OPENROUTER_API_KEY`: OpenRouter `deepseek/deepseek-r1:free` for deep chain-of-thought logic
- **External APIs**: arXiv API + Yahoo Finance API
- **Export Engines**: `jspdf` + `html2canvas` + Canvas Confetti

---

## 📦 Installation & Setup

```bash
# 1. Navigate to the project directory under your projects root (~/dev)
cd /home/hans/dev/vc-investment-analyst

# 2. Install dependencies
npm install

# 3. Environment Configuration (.env.local is pre-configured with your API keys)
cp .env.example .env.local

# 4. Start local development server
npm run dev
```

The application will run locally at `http://localhost:5173`.

---

## 🐙 Git Repository

- **Local Path**: `/home/hans/dev/vc-investment-analyst`
- **GitHub Remote**: `https://github.com/jtbeers/vc-investment-analyst.git`

---

*Venture Capital Investment Analyst Agent &copy; 2026 — Developed in `/home/hans/dev/vc-investment-analyst`*
