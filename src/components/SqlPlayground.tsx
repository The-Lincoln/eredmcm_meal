import React from "react";
import alasql from "alasql";
import { 
  Play, 
  Database, 
  Terminal, 
  ChevronRight, 
  Table, 
  Download, 
  CheckCircle, 
  XCircle, 
  HelpCircle,
  FileCode
} from "lucide-react";
import { Indicator, LogframeEntry, ActivityBudget } from "../types";
import { setupAlasqlSchema } from "../data";

interface SqlPlaygroundProps {
  indicators: Indicator[];
  logframe: LogframeEntry[];
  activities: ActivityBudget[];
}

export default function SqlPlayground({ indicators, logframe, activities }: SqlPlaygroundProps) {
  const [query, setQuery] = React.useState("SELECT indicator_number, result_code, indicator_name, actual_pct FROM indicators ORDER BY actual_pct DESC;");
  const [result, setResult] = React.useState<any[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<boolean>(false);

  // Initialize Schema on mount or state changes
  React.useEffect(() => {
    setupAlasqlSchema(alasql, indicators, logframe, activities);
  }, [indicators, logframe, activities]);

  // Execute Query
  const handleExecuteQuery = (customQuery?: string) => {
    setError(null);
    setResult(null);
    setSuccess(false);
    
    const queryToRun = customQuery || query;
    try {
      // Execute standard SQL query via alasql
      const rows = alasql(queryToRun);
      
      if (!rows || (Array.isArray(rows) && rows.length === 0)) {
        setResult([]);
        setSuccess(true);
        return;
      }

      // If response is nested or non-tabular, wrap in array
      if (Array.isArray(rows)) {
        setResult(rows);
      } else {
        setResult([rows]);
      }
      setSuccess(true);
    } catch (err: any) {
      console.error("[SQL Playground] Query failed:", err);
      setError(err.message || String(err));
    }
  };

  // One-click preloaded queries
  const templates = [
    {
      title: "Indicator Completion Rates",
      sql: "SELECT indicator_number, result_code, indicator_name, actual_pct FROM indicators ORDER BY actual_pct DESC;"
    },
    {
      title: "Calculate Budgets by Result Code",
      sql: "SELECT result_code, SUM(budget_eur) AS total_budget_eur FROM activities GROUP BY result_code ORDER BY total_budget_eur DESC;"
    },
    {
      title: "Low Performing Indicators (<80%)",
      sql: "SELECT indicator_number, result_code, indicator_name, actual_pct, progress_assessment FROM indicators WHERE actual_pct < 80;"
    },
    {
      title: "Search Mainstream CWD Indicators",
      sql: "SELECT indicator_name, actual_number, variance FROM indicators WHERE indicator_name LIKE '%CWD%' OR indicator_name LIKE '%disabilit%';"
    },
    {
      title: "Metadata Summary",
      sql: "SELECT * FROM project_meta;"
    }
  ];

  // Render headers dynamically based on SQL output keys
  const columns = React.useMemo(() => {
    if (!result || result.length === 0) return [];
    return Object.keys(result[0]);
  }, [result]);

  // Export SQL Result to CSV
  const handleExportCSV = () => {
    if (!result || result.length === 0) return;

    const headers = columns;
    const rows = result.map(row => 
      columns.map(col => {
        const val = row[col];
        if (val === null || val === undefined) return '""';
        const strVal = String(val);
        if (strVal.includes(',') || strVal.includes('"') || strVal.includes('\n')) {
          return `"${strVal.replace(/"/g, '""')}"`;
        }
        return strVal;
      })
    );

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sql_query_result.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="sql-playground-root">
      
      {/* Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-500" />
            SQLite Console Playground
          </h3>
          <p className="text-xs text-slate-400">Write and execute raw SQL queries on the live EREDMCM database using in-memory SQLite syntax.</p>
        </div>
        <div className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-500 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-blue-500" />
          Engine: Alasql v4 (SQLite standard)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Schema Explorer */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-5" id="schema-sidebar">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Database className="w-4 h-4 text-blue-500" />
              Database Schema
            </h4>
            <p className="text-[10px] text-slate-400 mt-1">Available relational tables</p>
          </div>

          <div className="space-y-4 text-xs font-medium text-slate-600">
            {/* Table 1: indicators */}
            <div className="space-y-1.5 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1 text-slate-800 font-bold">
                <ChevronRight className="w-3.5 h-3.5 text-blue-500" />
                <span>indicators</span>
              </div>
              <ul className="pl-5 space-y-1 text-[11px] text-slate-400 font-mono">
                <li>id <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>result_code <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>indicator_number <span className="text-[9px] font-sans text-emerald-500 font-semibold">(int)</span></li>
                <li>indicator_name <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>actual_number <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>actual_pct <span className="text-[9px] font-sans text-emerald-500 font-semibold">(int)</span></li>
                <li>variance_justification <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
              </ul>
            </div>

            {/* Table 2: activities */}
            <div className="space-y-1.5 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1 text-slate-800 font-bold">
                <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                <span>activities</span>
              </div>
              <ul className="pl-5 space-y-1 text-[11px] text-slate-400 font-mono">
                <li>id <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>result_code <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>activity_name <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>budget_eur <span className="text-[9px] font-sans text-emerald-500 font-semibold">(numeric)</span></li>
                <li>outcome <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
              </ul>
            </div>

            {/* Table 3: logframe */}
            <div className="space-y-1.5 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1 text-slate-800 font-bold">
                <ChevronRight className="w-3.5 h-3.5 text-cyan-500" />
                <span>logframe</span>
              </div>
              <ul className="pl-5 space-y-1 text-[11px] text-slate-400 font-mono">
                <li>id <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>level <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>logic <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>ovi <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
                <li>risks <span className="text-[9px] font-sans text-blue-500 font-semibold">(string)</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Editor and Query Workspace */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Query Templates Quick Select */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Query Templates</span>
            <div className="flex flex-wrap gap-2">
              {templates.map((tpl, tIdx) => (
                <button
                  key={tIdx}
                  onClick={() => {
                    setQuery(tpl.sql);
                    handleExecuteQuery(tpl.sql);
                  }}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 text-slate-600 text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  {tpl.title}
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor Console */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-xl" id="sql-terminal-box">
            
            {/* Terminal Header */}
            <div className="flex justify-between items-center px-6 py-3.5 bg-slate-950 border-b border-slate-850">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono font-bold text-slate-500 ml-2">Console.sql</span>
              </div>
              <button 
                onClick={() => handleExecuteQuery()}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-1.5 rounded-xl text-xs transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Execute Query
              </button>
            </div>

            {/* TextArea Editor */}
            <div className="relative">
              <textarea 
                className="w-full h-44 bg-slate-900 p-6 text-emerald-400 font-mono text-sm leading-relaxed focus:outline-none resize-none border-none"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                spellCheck="false"
              />
            </div>
          </div>

          {/* Results Window */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="sql-results-box">
            
            {/* Window Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-slate-50 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Table className="w-4 h-4 text-slate-500" />
                <h4 className="text-sm font-bold text-slate-700">Execution Result</h4>
              </div>
              
              {result && result.length > 0 && (
                <button 
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              )}
            </div>

            {/* Status logs */}
            <div className="p-6">
              {error && (
                <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  <div>
                    <span className="block font-bold">SQL Execution Error</span>
                    <p className="mt-0.5 leading-relaxed font-mono">{error}</p>
                  </div>
                </div>
              )}

              {success && result && result.length === 0 && (
                <div className="p-4 bg-blue-50 border border-blue-100 text-blue-700 rounded-2xl flex items-center gap-2 text-xs font-semibold">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                  Query executed successfully, but returned 0 rows (Empty set).
                </div>
              )}

              {/* Data Table */}
              {result && result.length > 0 && (
                <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 font-mono text-[10px] text-slate-400 font-bold uppercase">
                        {columns.map(col => (
                          <th key={col} className="px-4 py-3">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600 font-medium font-mono">
                      {result.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/50">
                          {columns.map(col => {
                            const val = row[col];
                            return (
                              <td key={col} className="px-4 py-3 max-w-xs truncate" title={String(val)}>
                                {val === null || val === undefined ? (
                                  <span className="text-slate-300 italic">NULL</span>
                                ) : (
                                  String(val)
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {!result && !error && (
                <div className="text-center py-8 text-slate-400 font-medium text-xs flex flex-col items-center justify-center gap-2">
                  <FileCode className="w-8 h-8 text-slate-300" />
                  Click "Execute Query" above or select a template to see SQLite table outputs.
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
