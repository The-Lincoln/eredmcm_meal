import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  TableProperties, 
  Layers, 
  Euro, 
  Terminal, 
  Sparkles, 
  RefreshCw,
  Menu,
  X
} from "lucide-react";
import { Indicator, LogframeEntry, ActivityBudget as ActivityType } from "./types";
import { initialIndicators, initialLogframe, initialActivities } from "./data";

// Lazy-load components
import Dashboard from "./components/Dashboard";
import IndicatorTable from "./components/IndicatorTable";
import Logframe from "./components/Logframe";
import ActivityBudget from "./components/ActivityBudget";
import SqlPlayground from "./components/SqlPlayground";
import AiReporter from "./components/AiReporter";

export default function App() {
  const [activeTab, setActiveTab] = React.useState<string>("DASHBOARD");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState<boolean>(false);

  // Persistent Indicators State
  const [indicators, setIndicators] = React.useState<Indicator[]>(() => {
    const saved = localStorage.getItem("eredmcm_indicators");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved indicators", e);
      }
    }
    return initialIndicators;
  });

  // Save changes to localStorage on change
  React.useEffect(() => {
    localStorage.setItem("eredmcm_indicators", JSON.stringify(indicators));
  }, [indicators]);

  // Handler to update specific indicator from Edit modal
  const handleUpdateIndicator = (updated: Indicator) => {
    setIndicators(prev => prev.map(ind => ind.id === updated.id ? updated : ind));
  };

  // Reset state helper
  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset all indicator progress values back to the project Year 1 Q4 defaults?")) {
      setIndicators(initialIndicators);
      localStorage.removeItem("eredmcm_indicators");
    }
  };

  const tabs = [
    { id: "DASHBOARD", label: "Dashboard", icon: LayoutDashboard },
    { id: "ITT", label: "Monitoring", icon: TableProperties },
    { id: "LOGFRAME", label: "Evaluation", icon: Layers },
    { id: "ACTIVITIES", label: "Activity Budgets", icon: Euro },
    { id: "SQL", label: "SQLite Console", icon: Terminal },
    { id: "AI_REPORTER", label: "Report Generation", icon: Sparkles }
  ];

  // Helper to render sidebar items
  const renderSidebarContent = () => (
    <>
      {/* Sidebar Header */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-base">E</div>
        <div>
          <span className="text-white font-semibold text-lg tracking-tight block">EREDMCM</span>
          <span className="text-[9px] text-slate-500 uppercase tracking-wider block -mt-1">Mymensingh Division</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-slate-500 text-xs font-bold uppercase tracking-widest px-3 pb-3">Navigation</div>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md font-medium text-sm transition-colors w-full text-left cursor-pointer ${
                active 
                  ? "bg-blue-600/10 text-blue-400" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom SQLite Widget */}
      <div className="p-4 mt-auto border-t border-slate-800/50">
        <div className="bg-slate-800 rounded-lg p-3">
          <div className="text-xs text-slate-500 mb-1">Storage Status (SQLite)</div>
          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-blue-500" style={{ width: "65%" }}></div>
          </div>
          <div className="text-[10px] text-slate-400">64.2 MB of 100 MB used</div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden">
      
      {/* 1. Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-900 flex-col shrink-0">
        {renderSidebarContent()}
      </aside>

      {/* 2. Mobile Sidebar Slide-out Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            {/* Sidebar drawer */}
            <motion.aside 
              className="fixed top-0 bottom-0 left-0 w-64 bg-slate-900 z-50 flex flex-col md:hidden shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              {renderSidebarContent()}
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-6 right-4 p-1 rounded-md text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 3. Main content workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Menu Trigger */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 -ml-1 rounded-md hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div>
              <h1 className="text-sm sm:text-lg font-semibold text-slate-800 leading-tight">
                {tabs.find(t => t.id === activeTab)?.label} Overview
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-tighter">
                Project: Economic Development & Micro-Credit Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Reset metrics action button */}
            <button 
              onClick={handleResetData}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs sm:text-sm font-medium shadow-sm transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Seed Metrics</span>
            </button>
            
            {/* MD Lincoln Lead Avatar */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 border-2 border-blue-50 flex items-center justify-center font-bold text-xs text-blue-700 shrink-0 select-none" title="MD Lincoln - M&E Hub Admin">
              ML
            </div>
          </div>
        </header>

        {/* Inner Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="max-w-7xl mx-auto space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="outline-none"
              >
                {activeTab === "DASHBOARD" && (
                  <Dashboard 
                    indicators={indicators} 
                    activities={initialActivities} 
                  />
                )}
                {activeTab === "ITT" && (
                  <IndicatorTable 
                    indicators={indicators} 
                    onUpdateIndicator={handleUpdateIndicator} 
                  />
                )}
                {activeTab === "LOGFRAME" && (
                  <Logframe 
                    logframe={initialLogframe} 
                  />
                )}
                {activeTab === "ACTIVITIES" && (
                  <ActivityBudget 
                    activities={initialActivities} 
                  />
                )}
                {activeTab === "SQL" && (
                  <SqlPlayground 
                    indicators={indicators} 
                    logframe={initialLogframe} 
                    activities={initialActivities} 
                  />
                )}
                {activeTab === "AI_REPORTER" && (
                  <AiReporter 
                    indicators={indicators} 
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>

    </div>
  );
}
