import React from "react";
import { 
  Search, 
  Filter, 
  Edit3, 
  Download, 
  X, 
  HelpCircle,
  TrendingUp, 
  TrendingDown, 
  Percent 
} from "lucide-react";
import { Indicator } from "../types";

interface IndicatorTableProps {
  indicators: Indicator[];
  onUpdateIndicator: (updated: Indicator) => void;
}

export default function IndicatorTable({ indicators, onUpdateIndicator }: IndicatorTableProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [resultFilter, setResultFilter] = React.useState("ALL");
  const [statusFilter, setStatusFilter] = React.useState("ALL");
  const [editingIndicator, setEditingIndicator] = React.useState<Indicator | null>(null);

  // Edit form states
  const [editActualNumber, setEditActualNumber] = React.useState("");
  const [editActualPct, setEditActualPct] = React.useState(0);
  const [editProgressAssessment, setEditProgressAssessment] = React.useState("");
  const [editVariance, setEditVariance] = React.useState("");
  const [editVarianceJustification, setEditVarianceJustification] = React.useState("");

  // Handler to open editor
  const handleEditClick = (ind: Indicator) => {
    setEditingIndicator(ind);
    setEditActualNumber(ind.actual_number);
    setEditActualPct(ind.actual_pct);
    setEditProgressAssessment(ind.progress_assessment);
    setEditVariance(ind.variance);
    setEditVarianceJustification(ind.variance_justification);
  };

  // Handler to save changes
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIndicator) return;

    const updated: Indicator = {
      ...editingIndicator,
      actual_number: editActualNumber,
      actual_pct: editActualPct,
      progress_assessment: editProgressAssessment,
      variance: editVariance,
      variance_justification: editVarianceJustification
    };

    onUpdateIndicator(updated);
    setEditingIndicator(null);
  };

  // Filtered indicators list
  const filteredIndicators = React.useMemo(() => {
    return indicators.filter(ind => {
      const matchesSearch = ind.indicator_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            ind.progress_assessment.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesResult = resultFilter === "ALL" || ind.result_code === resultFilter;

      let matchesStatus = true;
      if (statusFilter === "MET") {
        matchesStatus = ind.actual_pct >= 90;
      } else if (statusFilter === "PROGRESS") {
        matchesStatus = ind.actual_pct >= 60 && ind.actual_pct < 90;
      } else if (statusFilter === "CRITICAL") {
        matchesStatus = ind.actual_pct < 60;
      }

      return matchesSearch && matchesResult && matchesStatus;
    });
  }, [indicators, searchTerm, resultFilter, statusFilter]);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      "Result Code",
      "Indicator #",
      "Indicator Name",
      "Baseline Data",
      "Means of Verification",
      "Total 3-Yr Target",
      "Actual Number",
      "Actual %",
      "Progress Assessment",
      "Variance",
      "Variance Justification"
    ];

    const rows = filteredIndicators.map(ind => [
      `"${ind.result_code}"`,
      ind.indicator_number,
      `"${ind.indicator_name.replace(/"/g, '""')}"`,
      `"${ind.baseline.replace(/"/g, '""')}"`,
      `"${ind.means_of_verification.replace(/"/g, '""')}"`,
      `"${ind.total_target_3yr.replace(/"/g, '""')}"`,
      `"${ind.actual_number.replace(/"/g, '""')}"`,
      `${ind.actual_pct}%`,
      `"${ind.progress_assessment.replace(/"/g, '""')}"`,
      `"${ind.variance.replace(/"/g, '""')}"`,
      `"${ind.variance_justification.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "EREDMCM_ITT_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="itt-root">
      
      {/* Search and Filters Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search indicators or progress notes..." 
            className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Result Filter */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select 
              className="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none"
              value={resultFilter}
              onChange={(e) => setResultFilter(e.target.value)}
            >
              <option value="ALL">All Results</option>
              <option value="Global objective">Global Objective</option>
              <option value="Project objective">Project Objective</option>
              <option value="R1">Result 1 (Education)</option>
              <option value="R2">Result 2 (Minority Rights)</option>
              <option value="R3">Result 3 (Disability mainstream)</option>
              <option value="R4">Result 4 (Savings/IGAs)</option>
              <option value="R5">Result 5 (GO/NGO Linkages)</option>
            </select>
          </div>

          {/* Completion Status Filter */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <Percent className="w-3.5 h-3.5 text-slate-500" />
            <select 
              className="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="MET">On Track ({"\u2265"}90%)</option>
              <option value="PROGRESS">In Progress (60-89%)</option>
              <option value="CRITICAL">Critical ({"<"}60%)</option>
            </select>
          </div>

          {/* Export to CSV */}
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold px-4 py-2 rounded-xl text-xs transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* ITT Table Container */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="itt-table-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="itt-table">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ind. #</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Result Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider max-w-xs">Indicator Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">3-Yr Target</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actual Progress</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rate</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Variance Log</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
              {filteredIndicators.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-slate-400 font-medium">
                    No indicators match the specified filters.
                  </td>
                </tr>
              ) : (
                filteredIndicators.map((ind) => {
                  let badgeBg = "bg-rose-50 text-rose-600 border border-rose-100";
                  let statusDot = "bg-rose-400";
                  if (ind.actual_pct >= 90) {
                    badgeBg = "bg-emerald-50 text-emerald-700 border border-emerald-100";
                    statusDot = "bg-emerald-500";
                  } else if (ind.actual_pct >= 60) {
                    badgeBg = "bg-amber-50 text-amber-700 border border-amber-100";
                    statusDot = "bg-amber-500";
                  }

                  return (
                    <tr key={ind.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-mono text-xs text-slate-400 font-bold">{ind.indicator_number}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-slate-100 text-slate-500">
                          {ind.result_code}
                        </span>
                      </td>
                      <td className="px-6 py-4 max-w-sm">
                        <p className="font-semibold text-slate-800 leading-snug">{ind.indicator_name}</p>
                        <p className="text-xs text-slate-400 mt-1 block leading-relaxed line-clamp-2">
                          <span className="font-semibold text-slate-500">Verification:</span> {ind.means_of_verification}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{ind.total_target_3yr}</td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-700">{ind.actual_number || "-"}</p>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-1 italic">{ind.progress_assessment}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold ${badgeBg}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusDot}`} />
                          {ind.actual_pct}%
                        </span>
                      </td>
                      <td className="px-6 py-4 max-w-xs">
                        {ind.variance !== "0" && ind.variance !== "None" ? (
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md inline-flex items-center gap-0.5">
                              <TrendingDown className="w-3 h-3" />
                              {ind.variance}
                            </span>
                            <span className="text-[11px] text-slate-400 block line-clamp-2 leading-relaxed" title={ind.variance_justification}>
                              {ind.variance_justification}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md inline-flex items-center gap-0.5">
                            <TrendingUp className="w-3 h-3" />
                            Aligned
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleEditClick(ind)}
                          className="p-2 hover:bg-slate-100 text-slate-500 hover:text-blue-600 rounded-xl transition cursor-pointer"
                          title="Update Indicator actuals"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out Panel Modal for Editing */}
      {editingIndicator && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-end z-50 transition-opacity" id="edit-modal-overlay">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col justify-between overflow-y-auto" id="edit-modal-panel">
            
            {/* Header */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-blue-500" />
                  Update M&E Record
                </h3>
                <button 
                  onClick={() => setEditingIndicator(null)}
                  className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Indicator Brief */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 text-xs text-slate-500 space-y-2">
                <div className="flex justify-between font-bold text-blue-600 uppercase tracking-wider text-[10px]">
                  <span>Indicator #{editingIndicator.indicator_number}</span>
                  <span>{editingIndicator.result_code}</span>
                </div>
                <p className="font-semibold text-slate-700 leading-relaxed text-sm">
                  {editingIndicator.indicator_name}
                </p>
                <div className="pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">3-Year Target</span>
                  <span className="text-slate-600 font-medium">{editingIndicator.total_target_3yr}</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSave} className="space-y-4">
                
                {/* Actual Number Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Actual Value / Progress (e.g. 10 stipends, 220 members)
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white"
                    placeholder="Enter actual current result..."
                    value={editActualNumber}
                    onChange={(e) => setEditActualNumber(e.target.value)}
                    required
                  />
                </div>

                {/* Progress Percentage */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Completion Rate
                    </label>
                    <span className="text-sm font-bold text-blue-600">{editActualPct}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="120" 
                    className="w-full accent-blue-600"
                    value={editActualPct}
                    onChange={(e) => setEditActualPct(parseInt(e.target.value))}
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-1">
                    <span>0% Started</span>
                    <span>100% Fully Reached</span>
                    <span>120% Overperformed</span>
                  </div>
                </div>

                {/* Progress Assessment Narrative */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Progress Assessment (Narrative)
                  </label>
                  <textarea 
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white min-h-[70px]"
                    placeholder="Brief progress narrative summarizing current activity context..."
                    value={editProgressAssessment}
                    onChange={(e) => setEditProgressAssessment(e.target.value)}
                    required
                  />
                </div>

                {/* Variance Code */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Variance deviation (e.g. -5 stipends, -15% parents)
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white"
                    placeholder="Enter 0 or None if fully aligned..."
                    value={editVariance}
                    onChange={(e) => setEditVariance(e.target.value)}
                    required
                  />
                </div>

                {/* Variance Justification */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Variance / Risk Justification
                  </label>
                  <textarea 
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white min-h-[90px]"
                    placeholder="Detail justification if underperforming (e.g. exchange risk, crop delay, flooding)..."
                    value={editVarianceJustification}
                    onChange={(e) => setEditVarianceJustification(e.target.value)}
                  />
                </div>

              </form>
            </div>

            {/* Save Action */}
            <div className="border-t border-slate-100 pt-4 flex gap-3">
              <button 
                onClick={() => setEditingIndicator(null)}
                type="button"
                className="flex-1 py-2.5 border border-slate-200 text-slate-600 font-semibold rounded-xl text-sm hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                type="submit"
                className="flex-1 py-2.5 bg-slate-900 text-white font-semibold rounded-xl text-sm hover:bg-slate-800 transition"
              >
                Save Updates
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
