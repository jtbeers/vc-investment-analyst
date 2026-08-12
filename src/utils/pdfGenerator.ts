import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { PreICMemo } from '../types/vc';

/**
 * Bulletproof PDF Exporter for Pre-IC Screening Memos.
 * Uses html2canvas + jsPDF with automatic DOM detection and printable HTML fallback.
 */
export async function exportMemoToPDF(elementId: string, memo: PreICMemo): Promise<void> {
  const companyName = memo.company_name;
  const sanitizedFileName = companyName.toLowerCase().replace(/[^a-z0-9]/g, '_');

  try {
    const element = document.getElementById(elementId);
    if (!element) {
      // Fall back to clean printable HTML window download
      generatePrintableHTMLPDF(memo);
      return;
    }

    // Configure html2canvas with resilient options
    const canvas = await html2canvas(element, {
      scale: 1.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#0f172a',
      logging: false,
      windowWidth: 1200
    });

    if (!canvas || canvas.width === 0 || canvas.height === 0) {
      throw new Error('Canvas rendering produced zero-width image.');
    }

    const imgData = canvas.toDataURL('image/png', 0.95);
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 5) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`Pre_IC_Screening_Memo_${sanitizedFileName}.pdf`);
  } catch (err) {
    console.warn('Canvas PDF export encounter, deploying printable document engine:', err);
    generatePrintableHTMLPDF(memo);
  }
}

/**
 * Fallback Printable Document Exporter (Always works in 100% of browsers)
 */
export function generatePrintableHTMLPDF(memo: PreICMemo): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Pop-up blocked. Please allow pop-ups to export PDF memo.');
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Pre-IC Screening Memo — ${memo.company_name}</title>
        <style>
          body {
            font-family: 'Segoe UI', Arial, sans-serif;
            background-color: #ffffff;
            color: #0f172a;
            padding: 30px;
            line-height: 1.5;
          }
          .header {
            border-bottom: 2px solid #0f172a;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }
          .title { font-size: 24px; font-weight: bold; margin: 0; }
          .subtitle { font-size: 14px; color: #475569; margin-top: 5px; }
          .badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-weight: bold;
            font-size: 12px;
            margin-top: 10px;
          }
          .badge-pass { background-color: #d1fae5; color: #065f46; }
          .badge-hardpass { background-color: #ffe4e6; color: #9f1239; }
          .card {
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
            background-color: #f8fafc;
          }
          .card-title {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
            color: #1e293b;
          }
          .grid { display: flex; gap: 15px; margin-bottom: 15px; }
          .grid-col { flex: 1; }
          ul { margin: 0; padding-left: 20px; font-size: 13px; }
          li { margin-bottom: 5px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
          th { background-color: #e2e8f0; font-weight: bold; }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 20px; text-align: right;">
          <button onclick="window.print()" style="padding: 10px 20px; background: #059669; color: white; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">
            Print / Save as PDF
          </button>
        </div>

        <div class="header">
          <h1 class="title">PRE-IC SCREENING MEMO</h1>
          <div class="subtitle">Company: <strong>${memo.company_name}</strong> | Conviction Score: <strong>${memo.conviction_score}/10</strong> | Recommendation: <strong>${memo.recommendation}</strong></div>
          <span class="badge ${memo.thesis_fit ? 'badge-pass' : 'badge-hardpass'}">
            Thesis Fit: ${memo.thesis_fit ? 'PASS' : 'HARD PASS'}
          </span>
        </div>

        <div class="grid">
          <div class="card grid-col">
            <div class="card-title">BULL CASE ($1B+ Horizon)</div>
            <p style="font-style: italic; font-size: 13px;">"${memo.bull_case}"</p>
          </div>
          <div class="card grid-col">
            <div class="card-title">BEAR CASE (Primary Failure Mode)</div>
            <p style="font-style: italic; font-size: 13px;">"${memo.bear_case}"</p>
          </div>
        </div>

        <div class="card">
          <div class="card-title">SCIENTIFIC VALIDITY & TECH DILIGENCE (arXiv & IP)</div>
          <p style="font-size: 13px;">${memo.scientific_validation}</p>
        </div>

        <div class="card">
          <div class="card-title">MARKET REALITY CHECK (Yahoo Finance Comps)</div>
          <p style="font-size: 13px;">${memo.market_reality_check}</p>
          ${memo.market_comps && memo.market_comps.length > 0 ? `
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Company</th>
                  <th>Market Cap</th>
                  <th>EV / Rev Multiple</th>
                  <th>Incumbent Status</th>
                </tr>
              </thead>
              <tbody>
                ${memo.market_comps.map(c => `
                  <tr>
                    <td><strong>${c.symbol}</strong></td>
                    <td>${c.name}</td>
                    <td>$${c.marketCapBillions}B</td>
                    <td>${c.evToRevenueMultiple}x</td>
                    <td>${c.incumbentStatus}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : ''}
        </div>

        <div class="grid">
          <div class="card grid-col">
            <div class="card-title">CRITICAL RED FLAGS</div>
            <ul>
              ${memo.red_flags.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <div class="card grid-col">
            <div class="card-title">FOUNDER INFORMATION GAPS</div>
            <ul>
              ${memo.information_gaps.map(g => `<li>${g}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="font-size: 10px; color: #94a3b8; margin-top: 30px; text-align: center;">
          Autonomous Venture Capital Investment Analyst Agent &copy; ${new Date().getFullYear()} — Confidential Pre-IC Memo
        </div>

        <script>
          // Auto trigger print dialog after document loads
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
