import React from "react";
import { DollarSign, Search, ListFilter, ClipboardCheck, ArrowUpRight, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { ActivityBudget as ActivityType } from "../types";

interface ActivityBudgetProps {
  activities: ActivityType[];
}

export default function ActivityBudget({ activities }: ActivityBudgetProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedResult, setSelectedResult] = React.useState("ALL");

  // Filtered lists
  const filteredActivities = React.useMemo(() => {
    return activities.filter(act => {
      const matchesSearch = act.activity_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            act.outcome.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesResult = selectedResult === "ALL" || act.result_code === selectedResult;
      return matchesSearch && matchesResult;
    });
  }, [activities, searchTerm, selectedResult]);

  // Compute Total Financial Metrics
  const totalBudget = React.useMemo(() => {
    return activities.reduce((sum, act) => sum + act.budget_eur, 0);
  }, [activities]);

  const filteredBudgetSum = React.useMemo(() => {
    return filteredActivities.reduce((sum, act) => sum + act.budget_eur, 0);
  }, [filteredActivities]);

  // Top 5 most funded activities
  const topFundedActivities = React.useMemo(() => {
    return [...activities]
      .sort((a, b) => b.budget_eur - a.budget_eur)
      .slice(0, 5)
      .map(act => ({
        id: act.id,
        shortName: act.id,
        fullName: act.activity_name,
        budget: act.budget_eur
      }));
  }, [activities]);

  const COLORS = ["#2563eb", "#10b981", "#06b6d4", "#f59e0b", "#ec4899"];

  return (
    <div className="space-y-6" id="budget-root">
      
      {/* Overview Cards & Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total Budget Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-4" id="budget-overview-card">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Program Value</span>
              <h2 className="text-3xl font-extrabold text-slate-800">€{totalBudget.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex justify-between font-semibold text-slate-500">
              <span>Active Currency</span>
              <span className="text-slate-700">Euro (€)</span>
            </div>
            <div className="flex justify-between font-semibold text-slate-500">
              <span>Donor Partner</span>
              <span className="text-slate-700">DGD Belgium</span>
            </div>
            <div className="flex justify-between font-semibold text-slate-500">
              <span>Duration</span>
              <span className="text-slate-700">3 Years (2025-2028)</span>
            </div>
          </div>
        </div>

        {/* Top 5 Funded Activities Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-2 space-y-4" id="budget-chart-card">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Primary Program Expenditures</h3>
              <p className="text-[11px] text-slate-400">Top 5 highest funded M&E activities (Euros)</p>
            </div>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </div>
          <div className="h-40 w-full" id="budget-bar-mini">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topFundedActivities} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <XAxis type="number" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis dataKey="shortName" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  formatter={(value: any) => [`€${Number(value).toLocaleString()}`, "Budget"]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "10px", border: "none", color: "#fff" }}
                />
                <Bar dataKey="budget" radius={[0, 4, 4, 0]} maxBarSize={15}>
                  {topFundedActivities.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filter and Search Action */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search activities or outcomes..." 
            className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters Summary */}
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <ListFilter className="w-3.5 h-3.5 text-slate-500" />
            <select 
              className="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none"
              value={selectedResult}
              onChange={(e) => setSelectedResult(e.target.value)}
            >
              <option value="ALL">All Result Budgets</option>
              <option value="R1">Result 1: School Environment (€76.8K)</option>
              <option value="R2">Result 2: Ethnic Minorities (€38.3K)</option>
              <option value="R3">Result 3: Disability Mainstreaming (€61.2K)</option>
              <option value="R4">Result 4: Cooperatives & IGAs (€86.7K)</option>
              <option value="R5">Result 5: Advocacy Links (€9.5K)</option>
            </select>
          </div>

          <span className="text-xs font-bold text-slate-400">
            Selected: <span className="text-blue-600">€{filteredBudgetSum.toLocaleString()}</span>
          </span>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="activities-grid-cards">
        {filteredActivities.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-400 font-semibold bg-white rounded-3xl border border-slate-100 shadow-sm">
            No activity plans match current filters.
          </div>
        ) : (
          filteredActivities.map((act) => {
            let leftColor = "border-l-blue-600";
            let codeLabelBg = "bg-blue-50 text-blue-700";
            if (act.result_code === "R2") {
              leftColor = "border-l-cyan-500";
              codeLabelBg = "bg-cyan-50 text-cyan-700";
            } else if (act.result_code === "R3") {
              leftColor = "border-l-emerald-500";
              codeLabelBg = "bg-emerald-50 text-emerald-700";
            } else if (act.result_code === "R4") {
              leftColor = "border-l-amber-500";
              codeLabelBg = "bg-amber-50 text-amber-700";
            } else if (act.result_code === "R5") {
              leftColor = "border-l-rose-500";
              codeLabelBg = "bg-rose-50 text-rose-700";
            }

            return (
              <div 
                key={act.id} 
                className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm border-l-4 ${leftColor} flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow`}
                id={`activity-card-${act.id}`}
              >
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${codeLabelBg}`}>
                      {act.result_code} • {act.id}
                    </span>
                    <span className="text-sm font-bold text-slate-800 flex items-center gap-0.5">
                      €{act.budget_eur.toLocaleString()}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 leading-snug">
                    {act.activity_name}
                  </h4>
                </div>

                {/* Body details */}
                <div className="space-y-3 pt-3 border-t border-slate-50 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-1">Intended Outcome</span>
                    <p className="text-slate-600 font-medium leading-relaxed">{act.outcome}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-1 flex items-center gap-1">
                      <ClipboardCheck className="w-3.5 h-3.5 text-emerald-500" />
                      MoV Sources
                    </span>
                    <p className="text-slate-500 leading-relaxed italic">{act.sources}</p>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
