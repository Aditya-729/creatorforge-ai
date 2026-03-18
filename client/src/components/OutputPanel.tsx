import React, { useState } from "react";
import {
  Copy,
  Check,
  RefreshCw,
  Download,
  Trash2,
  Hash,
  MessageSquare,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GenerateResponse, RefineMode, REFINE_MODE_LABELS, CONTENT_TYPE_LABELS } from "../types";
import { useClipboard } from "../hooks/useClipboard";

interface OutputPanelProps {
  result: GenerateResponse;
  isRefining: boolean;
  onRegenerate: () => void;
  onRefine: (mode: RefineMode) => void;
  onClear: () => void;
  refinedContent?: string;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  result,
  isRefining,
  onRegenerate,
  onRefine,
  onClear,
  refinedContent,
}) => {
  const displayContent = refinedContent ?? result.content;
  const { copied, copy } = useClipboard();
  const [showRefineOptions, setShowRefineOptions] = useState(false);

  const handleExport = () => {
    const text = [
      `# ${result.title}`,
      "",
      displayContent,
      "",
      result.summary ? `Summary: ${result.summary}` : "",
      result.cta ? `CTA: ${result.cta}` : "",
      result.hashtags.length > 0 ? `Hashtags: ${result.hashtags.join(" ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const refineModes: RefineMode[] = [
    "make_shorter",
    "make_more_engaging",
    "make_more_professional",
    "add_stronger_hook",
    "improve_cta",
    "convert_to_thread",
    "convert_to_linkedin",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card p-6 space-y-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-brand-400 flex-shrink-0" />
            <span className="text-xs font-medium text-brand-400 uppercase tracking-wider">Generated</span>
            <span className="badge bg-slate-800 text-slate-400 border border-slate-700/40">
              {CONTENT_TYPE_LABELS[result.metadata.contentType]}
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-100 leading-tight">{result.title}</h2>
        </div>
        <button onClick={onClear} className="btn-ghost p-2 rounded-lg flex-shrink-0" title="Clear output">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
        <pre className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
          {displayContent}
        </pre>
      </div>

      {/* Summary */}
      {result.summary && (
        <div className="bg-brand-500/5 border border-brand-500/20 rounded-xl p-4">
          <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-1.5">Summary</p>
          <p className="text-sm text-slate-300 leading-relaxed">{result.summary}</p>
        </div>
      )}

      {/* CTA */}
      {result.cta && (
        <div className="bg-violet-500/5 border border-violet-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Suggested CTA</p>
          </div>
          <p className="text-sm text-slate-300">{result.cta}</p>
        </div>
      )}

      {/* Hashtags */}
      {result.hashtags.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Hash className="w-3.5 h-3.5 text-slate-500" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Hashtags</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {result.hashtags.map((tag) => (
              <span key={tag} className="badge bg-slate-800 text-slate-400 border border-slate-700/40">
                {tag.startsWith("#") ? tag : `#${tag}`}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        <button
          onClick={() => copy(displayContent)}
          className={`btn-secondary text-sm flex items-center gap-2 ${copied ? "border-green-500/40 text-green-400" : ""}`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy"}
        </button>

        <button onClick={onRegenerate} className="btn-secondary text-sm flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </button>

        <button onClick={handleExport} className="btn-secondary text-sm flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export .txt
        </button>

        <button
          onClick={() => setShowRefineOptions((v) => !v)}
          className={`btn-secondary text-sm flex items-center gap-2 ml-auto ${showRefineOptions ? "border-brand-500/40 text-brand-400" : ""}`}
        >
          <Sparkles className="w-4 h-4" />
          Refine
          {showRefineOptions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Refine Options */}
      <AnimatePresence>
        {showRefineOptions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-1 border-t border-slate-800/60">
              <p className="text-xs text-slate-500 mb-3 mt-3">Choose a refinement to apply:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {refineModes.map((mode) => (
                  <button
                    key={mode}
                    onClick={() => {
                      onRefine(mode);
                      setShowRefineOptions(false);
                    }}
                    disabled={isRefining}
                    className="text-xs btn-secondary py-2 px-3 text-center disabled:opacity-50"
                  >
                    {isRefining ? "Refining..." : REFINE_MODE_LABELS[mode]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Metadata */}
      <div className="pt-2 border-t border-slate-800/40 flex flex-wrap gap-x-4 gap-y-1">
        <span className="text-xs text-slate-600">
          Provider: <span className="text-slate-500">{result.metadata.provider}</span>
        </span>
        <span className="text-xs text-slate-600">
          Tone: <span className="text-slate-500">{result.metadata.tone}</span>
        </span>
        <span className="text-xs text-slate-600">
          Length: <span className="text-slate-500">{result.metadata.length}</span>
        </span>
        {result.metadata.creatorStyle && (
          <span className="text-xs text-slate-600">
            Style: <span className="text-slate-500">{result.metadata.creatorStyle}</span>
          </span>
        )}
      </div>
    </motion.div>
  );
};
