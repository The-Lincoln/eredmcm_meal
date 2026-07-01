import React from "react";
import { 
  Sparkles, 
  FileText, 
  Printer, 
  RefreshCw, 
  ShieldAlert, 
  CheckCircle, 
  TrendingUp,
  TrendingDown,
  Info,
  HelpCircle
} from "lucide-react";
import { Indicator, AiEvaluationReport } from "../types";

interface AiReporterProps {
  indicators: Indicator[];
}

export default function AiReporter({ indicators }: AiReporterProps) {
  const [reportType, setReportType] = React.useState("Comprehensive Narrative Evaluation");
  const [focusArea, setFocusArea] = React.useState("Degressive Budgeting Risks & Year 2 Readiness");
  const [loading, setLoading] = React.useState(false);
  const [report, setReport] = React.useState<AiEvaluationReport | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Trigger Gemini Analysis via express backend API
  const handleRequestAiEvaluation = async () => {
    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const response = await fetch("/api/analyze-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          indicatorsData: indicators.map(ind => ({
            num: ind.indicator_number,
            result_code: ind.result_code,
            name: ind.indicator_name,
            target: ind.total_target_3yr,
            actual: ind.actual_number,
            pct: ind.actual_pct,
            progress: ind.progress_assessment,
            variance: ind.variance,
            variance_justification: ind.variance_justification
          })),
          reportType,
          focusArea
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to contact M&E AI analyst server.");
      }

      const reportData: AiEvaluationReport = await response.json();
      setReport(reportData);
    } catch (err: any) {
      console.error("[AiReporter] Evaluation request failed:", err);
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  // Printable layout triggers window print standard
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="ai-reporter-root">
      
      {/* Configuration Header Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            AI Report Architect & Evaluation Assistant
          </h3>
          <p className="text-xs text-slate-400">
            Generate formal narrative reports and consult Google's Gemini AI on risk profiles, variance mitigations, and degressive budget planning.
          </p>
        </div>

        {/* Input fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Report Type */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Report Framework</label>
            <select 
              className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="Comprehensive Narrative Evaluation">Comprehensive Narrative Evaluation</option>
              <option value="Year 1 Q4 Summary & Year 2 Readiness">Year 1 Q4 Summary & Year 2 Readiness</option>
              <option value="Variance & Deviation Analysis">Variance & Deviation Analysis</option>
              <option value="Risk Assessment & Degressive Budget stress test">Risk Assessment & Degressive Budget stress test</option>
            </select>
          </div>

          {/* Focus Area */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Specific Focus Target</label>
            <select 
              className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white"
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
            >
              <option value="Degressive Budgeting Risks & Year 2 Readiness">Degressive Budgeting Risks & Year 2 Readiness</option>
              <option value="CWD Mainstreaming & Accessible School Infrastructures">CWD Mainstreaming & Accessible School Infrastructures</option>
              <option value="Cooperative Savings & IGA Micro-Business Profatibility">Cooperative Savings & IGA Micro-Business Profatibility</option>
              <option value="Political Will & Local Govt Advocacy linkages">Political Will & Local Govt Advocacy linkages</option>
            </select>
          </div>

        </div>

        {/* Action button */}
        <div className="flex gap-3">
          <button 
            onClick={handleRequestAiEvaluation}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition cursor-pointer"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {loading ? "Generating Report..." : "Architect AI Narrative Evaluation"}
          </button>

          {report && (
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold px-4 py-2.5 rounded-xl text-sm transition"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
          )}
        </div>
      </div>

      {/* Warning/Error messages */}
      {error && (
        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl text-xs font-semibold leading-relaxed">
          <span className="block font-bold mb-1">M&E AI Connection Error</span>
          {error}
        </div>
      )}

      {/* Render AI M&E evaluation PDF layout */}
      {report ? (
        <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-xl space-y-8 print:border-none print:shadow-none print:p-0" id="print-me-report">
          
          {/* Cover/Header Block */}
          <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">EREDMCM Platform Generated Evaluation</span>
              <h2 className="text-2xl font-black text-slate-800">Formal Narrative Performance Report</h2>
              <p className="text-xs text-slate-500">Subject: Project Monitoring Assessment • Prepared by: M&E AI evaluation Module (Gemini 3.5)</p>
            </div>
            <div className="text-right text-xs text-slate-400 font-medium">
              <p>Period: Year 1 Q4 Assessment</p>
              <p>Date: July 1, 2026</p>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-500" />
              1. Executive Summary
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed text-justify">
              {report.executiveSummary}
            </p>
          </div>

          {/* Section 2: Progress by Result Area */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              2. Result Progress Analysis
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {report.resultProgressAnalysis.map((item, index) => {
                let statusBg = "bg-emerald-50 text-emerald-700 border-emerald-100";
                if (item.status.includes("Attention") || item.status.includes("Delay")) {
                  statusBg = "bg-amber-50 text-amber-700 border-amber-100";
                } else if (item.status.includes("Off")) {
                  statusBg = "bg-rose-50 text-rose-700 border-rose-100";
                }

                return (
                  <div key={index} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-800">{item.resultCode}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${statusBg}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify">
                      {item.narrative}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 3: SWOT Analysis */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-500" />
              3. M&E SWOT Analysis
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Strengths */}
              <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">Strengths (Observed Achievements)</span>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-3 list-disc leading-relaxed">
                  {report.swotAnalysis.strengths.map((str, sIdx) => (
                    <li key={sIdx}>{str}</li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100 space-y-2">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block">Weaknesses (Observed Hurdles)</span>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-3 list-disc leading-relaxed">
                  {report.swotAnalysis.weaknesses.map((weak, wIdx) => (
                    <li key={wIdx}>{weak}</li>
                  ))}
                </ul>
              </div>

              {/* Opportunities */}
              <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-2">
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">Opportunities (Year 2 Linkages)</span>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-3 list-disc leading-relaxed">
                  {report.swotAnalysis.opportunities.map((opp, oIdx) => (
                    <li key={oIdx}>{opp}</li>
                  ))}
                </ul>
              </div>

              {/* Threats */}
              <div className="p-5 bg-rose-50/50 rounded-2xl border border-rose-100 space-y-2">
                <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">Threats (External Risks)</span>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-3 list-disc leading-relaxed">
                  {report.swotAnalysis.threats.map((thr, tIdx) => (
                    <li key={tIdx}>{thr}</li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Section 4: Risk Matrix and Mitigations */}
          <div className="space-y-4 pt-4 border-t border-slate-100" id="print-risks-table">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-blue-500" />
              4. M&E Risk Mitigation Matrix
            </h4>
            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="px-5 py-3">Risk Scenario</th>
                    <th className="px-5 py-3">Impact Impact</th>
                    <th className="px-5 py-3">Mitigation Action Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {report.riskAssessment.map((risk, idx) => {
                    let impactColor = "text-rose-600 bg-rose-50";
                    if (risk.impact.includes("Low")) {
                      impactColor = "text-emerald-600 bg-emerald-50";
                    } else if (risk.impact.includes("Med")) {
                      impactColor = "text-amber-600 bg-amber-50";
                    }

                    return (
                      <tr key={idx}>
                        <td className="px-5 py-3 font-semibold text-slate-800 max-w-xs">{risk.risk}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded-full font-bold uppercase ${impactColor}`}>
                            {risk.impact}
                          </span>
                        </td>
                        <td className="px-5 py-3 max-w-sm leading-relaxed text-justify">{risk.mitigationStrategy}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 5: Recommendations */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              5. Lead Auditor Recommendations
            </h4>
            <ul className="text-xs text-slate-600 space-y-2 pl-4 list-decimal leading-relaxed">
              {report.keyRecommendations.map((rec, rIdx) => (
                <li key={rIdx} className="font-medium">{rec}</li>
              ))}
            </ul>
          </div>

        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm text-center text-slate-400 font-medium text-sm flex flex-col items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-blue-300" />
          No report generated yet. Configure options and click "Architect AI Narrative Evaluation" to request live model feedback on project indicators.
        </div>
      )}

    </div>
  );
}
