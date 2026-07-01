import React from "react";
import { ListFilter, ShieldAlert, BookOpen, Layers } from "lucide-react";
import { LogframeEntry } from "../types";

interface LogframeProps {
  logframe: LogframeEntry[];
}

export default function Logframe({ logframe }: LogframeProps) {
  const [selectedLevel, setSelectedLevel] = React.useState("ALL");

  const levelsList = React.useMemo(() => {
    return ["ALL", "Global objective", "Specific objective", "Result 1", "Result 2", "Result 3", "Result 4", "Result 5"];
  }, []);

  const filteredLogframe = React.useMemo(() => {
    if (selectedLevel === "ALL") return logframe;
    return logframe.filter(lf => lf.level === selectedLevel);
  }, [logframe, selectedLevel]);

  return (
    <div className="space-y-6" id="logframe-root">
      
      {/* Filters Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Logic Frame (Logframe) Matrix</h3>
          <p className="text-xs text-slate-400">Intervention pathways, Objectively Verifiable Indicators (OVIs), and Assumptions</p>
        </div>
        
        {/* Level Select */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl w-full sm:w-auto">
          <ListFilter className="w-3.5 h-3.5 text-slate-500" />
          <select 
            className="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none w-full sm:w-auto"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            {levelsList.map(lvl => (
              <option key={lvl} value={lvl}>
                {lvl === "ALL" ? "All Matrix Levels" : lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Cards representing the Logical Matrix */}
      <div className="grid grid-cols-1 gap-6" id="logframe-grid">
        {filteredLogframe.map((entry, index) => {
          let sideBadgeBg = "bg-blue-50 text-blue-700";
          if (entry.level.includes("Global")) sideBadgeBg = "bg-rose-50 text-rose-700";
          else if (entry.level.includes("Specific")) sideBadgeBg = "bg-purple-50 text-purple-700";
          else if (entry.level.includes("Result")) sideBadgeBg = "bg-emerald-50 text-emerald-700";

          return (
            <div 
              key={entry.id} 
              className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row"
              id={`logframe-entry-${entry.id}`}
            >
              {/* Level Left Rail */}
              <div className={`md:w-56 p-6 ${sideBadgeBg} flex flex-col justify-between border-r border-slate-50`}>
                <span className="text-[10px] font-bold tracking-widest uppercase">Hierarchy Level</span>
                <h4 className="text-base font-bold mt-2 leading-snug">{entry.level}</h4>
                <div className="hidden md:block mt-8">
                  <Layers className="w-8 h-8 opacity-20" />
                </div>
              </div>

              {/* Matrix Core Grid */}
              <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Logic of Intervention */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Logic of Intervention</span>
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                    {entry.logic}
                  </p>
                </div>

                {/* Objectively Verifiable Indicators (OVI) */}
                <div className="space-y-1.5 lg:col-span-1 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider block">Verifiable Indicators (OVI)</span>
                  <div className="text-xs text-slate-600 font-medium space-y-2 leading-relaxed">
                    {entry.ovi.split("\n").map((line, lIdx) => (
                      <p key={lIdx}>{line}</p>
                    ))}
                  </div>
                </div>

                {/* Sources of Verification */}
                <div className="space-y-1.5 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-emerald-500" />
                    Sources of Verification
                  </span>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {entry.sources || "N/A"}
                  </p>
                </div>

                {/* Assumptions and Risks */}
                <div className="space-y-1.5 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6 bg-slate-50/50 p-3 rounded-2xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3 text-amber-500" />
                    Assumptions and Risks
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {entry.risks || "No major risks identified for this matrix level."}
                  </p>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
