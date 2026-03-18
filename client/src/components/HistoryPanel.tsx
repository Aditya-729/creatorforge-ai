import React from "react";
import { Clock, Trash2, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HistoryEntry, CONTENT_TYPE_LABELS } from "../types";

interface HistoryPanelProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-300">Recent Generations</h3>
          <span className="badge bg-slate-800 text-slate-500 border border-slate-700/40">{history.length}</span>
        </div>
        <button onClick={onClear} className="btn-ghost text-xs flex items-center gap-1.5">
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {history.slice(0, 5).map((entry) => (
            <motion.button
              key={entry.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              onClick={() => onSelect(entry)}
              className="w-full text-left p-3 rounded-xl border border-slate-800/60 bg-slate-800/30 hover:bg-slate-800/60 hover:border-slate-700/60 transition-all duration-200 flex items-center gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-300 truncate">{entry.topic}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-600">
                    {CONTENT_TYPE_LABELS[entry.result.metadata.contentType]}
                  </span>
                  <span className="text-xs text-slate-700">·</span>
                  <span className="text-xs text-slate-600">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-600 flex-shrink-0" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
