import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  GraduationCap, 
  TrendingUp, 
  Euro, 
  MapPin, 
  FileCheck, 
  Award, 
  AlertTriangle 
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from "recharts";
import { Indicator, ActivityBudget } from "../types";

interface DashboardProps {
  indicators: Indicator[];
  activities: ActivityBudget[];
}

export default function Dashboard({ indicators, activities }: DashboardProps) {
  // Compute M&E Statistics
  const totalIndicators = indicators.length;
  const onTrackIndicators = indicators.filter(ind => ind.actual_pct >= 90).length;
  const criticalIndicators = indicators.filter(ind => ind.actual_pct < 60).length;
  const progressPercent = Math.round((onTrackIndicators / totalIndicators) * 100);

  // Compute actual budgets by Result Code
  const budgetByResult = React.useMemo(() => {
    const map: Record<string, { name: string; budget: number; color: string }> = {
      R1: { name: "R1: Secure Education", budget: 0, color: "#2563eb" },
      R2: { name: "R2: Ethnic Minority Rights", budget: 0, color: "#06b6d4" },
      R3: { name: "R3: Disability Mainstreaming", budget: 0, color: "#10b981" },
      R4: { name: "R4: SHG Cooperatives / IGA", budget: 0, color: "#f59e0b" },
      R5: { name: "R5: GO/NGO Advocacy Links", budget: 0, color: "#ec4899" }
    };

    activities.forEach(act => {
      if (map[act.result_code]) {
        map[act.result_code].budget += act.budget_eur;
      }
    });

    return Object.keys(map).map(key => ({
      result_code: key,
      label: map[key].name,
      budget: parseFloat(map[key].budget.toFixed(2)),
      color: map[key].color
    }));
  }, [activities]);

  const totalBudget = React.useMemo(() => {
    return budgetByResult.reduce((sum, item) => sum + item.budget, 0);
  }, [budgetByResult]);

  // Performance progress of R1-R5 (mean percentage indicator progress)
  const performanceByResult = React.useMemo(() => {
    const sums: Record<string, { sum: number; count: number }> = {};
    indicators.forEach(ind => {
      const code = ind.result_code;
      if (["R1", "R2", "R3", "R4", "R5"].includes(code)) {
        if (!sums[code]) {
          sums[code] = { sum: 0, count: 0 };
        }
        sums[code].sum += ind.actual_pct;
        sums[code].count += 1;
      }
    });

    return Object.keys(sums).map(key => ({
      name: key,
      percentage: Math.round(sums[key].sum / sums[key].count),
      count: sums[key].count
    }));
  }, [indicators]);

  const COLORS = ["#2563eb", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];

  return (
    <div className="space-y-8" id="dashboard-root">
      
      {/* Upper Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI 1: Educational Access */}
        <motion.div 
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          id="kpi-card-education"
        >
          <div>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Active Enrollment</span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">954 / 954</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">100% target maintained</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <GraduationCap className="w-7 h-7" />
          </div>
        </motion.div>

        {/* KPI 2: CWD Integration */}
        <motion.div 
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          id="kpi-card-cwd"
        >
          <div>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">CWD Mainstreamed</span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">300 CWD</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">100% enrollment target met</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Users className="w-7 h-7" />
          </div>
        </motion.div>

        {/* KPI 3: Savings Cooperatives */}
        <motion.div 
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          id="kpi-card-shg"
        >
          <div>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Active Cooperatives</span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">40 SHGs</h3>
            <p className="text-xs text-amber-600 font-medium mt-1">92% Weekly Saving Discipline</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Award className="w-7 h-7" />
          </div>
        </motion.div>

        {/* KPI 4: Financial Value */}
        <motion.div 
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          id="kpi-card-budget"
        >
          <div>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Active M&E Budget</span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">€{totalBudget.toLocaleString()}</h3>
            <p className="text-xs text-blue-600 font-medium mt-1">100% funded (DGD Belgium)</p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
            <Euro className="w-7 h-7" />
          </div>
        </motion.div>
      </div>

      {/* KPI M&E Performance Overview */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 relative overflow-hidden" id="me-overview-banner">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
          <TrendingUp className="w-96 h-96" />
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              M&E Project Health Assessment
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              EREDMCM Overall Progress is at <span className="text-emerald-400">{progressPercent}%</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              As of April 2026, Year 1 milestones are completed successfully. Most education targets, inclusive classroom adjustments, and cooperative formations are fully met. Major attention points involve scaling degressive contributions for stipends as Year 2 launches.
            </p>
          </div>
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-slate-300 uppercase">Indicator Health Count</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">On Track / Met ({"\u2265"}90%)</span>
                  <span className="text-emerald-400 font-bold">{onTrackIndicators} / {totalIndicators}</span>
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Needs Attention (60-89%)</span>
                <span className="text-amber-400 font-bold">{totalIndicators - onTrackIndicators - criticalIndicators}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Critical ({"<"}60%)</span>
                <span className="text-rose-400 font-bold">{criticalIndicators}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Budget Allocation by Result Code */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4" id="chart-card-budget">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Resource Allocation</h3>
              <p className="text-xs text-slate-400">Activity budgets in Euros (€) categorized by Result Code</p>
            </div>
            <div className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-xs font-semibold">
              Total: €{totalBudget.toLocaleString()}
            </div>
          </div>
          <div className="h-80 w-full" id="budget-barchart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetByResult} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="result_code" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  formatter={(value: any) => [`€${Number(value).toLocaleString()}`, "Budget Allocated"]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "none", color: "#fff" }}
                  labelStyle={{ color: "#94a3b8", fontWeight: "bold" }}
                />
                <Bar dataKey="budget" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={45}>
                  {budgetByResult.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Average Progress Percentage by Result Area */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4" id="chart-card-performance">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Mean Result Achievement Rate</h3>
            <p className="text-xs text-slate-400">Average % indicator completion against project targets</p>
          </div>
          <div className="h-80 w-full" id="performance-piechart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={performanceByResult}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="percentage"
                >
                  {performanceByResult.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => [`${value}%`, "Mean Completion"]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "none", color: "#fff" }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  iconType="circle"
                  iconSize={8}
                  formatter={(value: any, entry: any) => {
                    const data = entry.payload;
                    return <span className="text-xs font-medium text-slate-500">{data.name} ({data.percentage}%)</span>;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section: Location & Warning Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Project Geographic Information */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4" id="geographic-card">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold text-slate-800">EREDMCM Regional Hubs</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            The EREDMCM project is concentrated in key marginalized pockets within the Mymensingh Division, utilizing community networks to establish physical therapy centers, child clubs, and cooperative savings hubs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Bolashpur School</span>
              <p className="text-sm font-semibold text-slate-700 mt-1">3.2% Disabled Admissions</p>
              <span className="text-[10px] text-slate-400 block mt-1">Mainstream inclusive model</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Beenpara PCC Clinic</span>
              <p className="text-sm font-semibold text-slate-700 mt-1">280 Children Access</p>
              <span className="text-[10px] text-slate-400 block mt-1">Active primary classroom hub</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">6 PRT Center Hubs</span>
              <p className="text-sm font-semibold text-slate-700 mt-1">60 CWD Served</p>
              <span className="text-[10px] text-slate-400 block mt-1">Localized physical therapy</span>
            </div>
          </div>
        </div>

        {/* M&E Risk / Observation Log */}
        <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-100 space-y-4" id="risk-log-card">
          <div className="flex items-center gap-2 text-amber-800">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-bold">M&E Attention Alerts</h3>
          </div>
          <div className="space-y-4 text-xs leading-relaxed text-amber-800">
            <div className="border-l-2 border-amber-400 pl-3">
              <strong className="block text-amber-900">Degressive Budget Model (R1/R3)</strong>
              Parents must take on 25%-50% of monthly stipend costs in Year 2. Needs counseling sessions so parent savings match.
            </div>
            <div className="border-l-2 border-amber-400 pl-3">
              <strong className="block text-amber-900">Exchange Rate Fluctuation Risk</strong>
              Exchange rate risks capped at 5% of overall budget require vigilance during quarterly procurements.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
