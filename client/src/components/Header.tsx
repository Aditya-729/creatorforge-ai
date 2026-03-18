import React from "react";
import { Zap } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Zap className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text leading-none">CreatorForge AI</h1>
              <p className="text-xs text-slate-500 leading-none mt-0.5">Content Generation Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="badge bg-brand-500/10 text-brand-400 border border-brand-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              AI Ready
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
