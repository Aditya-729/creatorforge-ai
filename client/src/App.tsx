import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "./components/Header";
import { GeneratorForm } from "./components/GeneratorForm";
import { OutputPanel } from "./components/OutputPanel";
import { LoadingSkeleton } from "./components/LoadingSkeleton";
import { ErrorMessage } from "./components/ErrorMessage";
import { HistoryPanel } from "./components/HistoryPanel";
import { generateContent, refineContent, fetchStyles } from "./services/api";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  GenerateRequest,
  GenerateResponse,
  RefineMode,
  StylePreset,
  HistoryEntry,
} from "./types";
import { Sparkles } from "lucide-react";

const App: React.FC = () => {
  const [styles, setStyles] = useState<StylePreset[]>([]);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [refinedContent, setRefinedContent] = useState<string | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRequest, setLastRequest] = useState<GenerateRequest | null>(null);
  const [history, setHistory, clearHistory] = useLocalStorage<HistoryEntry[]>("cf_history", []);

  useEffect(() => {
    fetchStyles()
      .then(setStyles)
      .catch(() => {
        // Styles are optional — fail silently
      });
  }, []);

  const handleGenerate = useCallback(async (req: GenerateRequest) => {
    setIsGenerating(true);
    setError(null);
    setRefinedContent(undefined);
    setLastRequest(req);

    try {
      const data = await generateContent(req);
      setResult(data);
      setHistory((prev) => [
        { id: data.id, topic: req.topic, result: data, createdAt: new Date().toISOString() },
        ...prev.slice(0, 19),
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setIsGenerating(false);
    }
  }, [setHistory]);

  const handleRegenerate = useCallback(() => {
    if (lastRequest) handleGenerate(lastRequest);
  }, [lastRequest, handleGenerate]);

  const handleRefine = useCallback(
    async (mode: RefineMode) => {
      if (!result) return;
      setIsRefining(true);
      setError(null);

      try {
        const data = await refineContent({
          originalContent: refinedContent ?? result.content,
          refineMode: mode,
          creatorStyle: result.metadata.creatorStyle,
        });
        setRefinedContent(data.refinedContent);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Refinement failed");
      } finally {
        setIsRefining(false);
      }
    },
    [result, refinedContent]
  );

  const handleClear = useCallback(() => {
    setResult(null);
    setRefinedContent(undefined);
    setError(null);
  }, []);

  const handleHistorySelect = useCallback((entry: HistoryEntry) => {
    setResult(entry.result);
    setRefinedContent(undefined);
    setError(null);
    setLastRequest({
      topic: entry.topic,
      contentType: entry.result.metadata.contentType,
      tone: entry.result.metadata.tone,
      length: entry.result.metadata.length,
      creatorStyle: entry.result.metadata.creatorStyle,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 badge bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-4 px-4 py-2">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Content Generation
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3">
            Create content that{" "}
            <span className="gradient-text">actually converts</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Generate platform-optimized content for any channel in seconds. Choose your style, tone, and let AI do the heavy lifting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Form */}
          <div className="space-y-5">
            <GeneratorForm
              styles={styles}
              isLoading={isGenerating}
              onSubmit={handleGenerate}
            />
            <HistoryPanel
              history={history}
              onSelect={handleHistorySelect}
              onClear={clearHistory}
            />
          </div>

          {/* Right: Output */}
          <div className="space-y-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {error && !isGenerating && (
                <ErrorMessage
                  key="error"
                  message={error}
                  onRetry={lastRequest ? handleRegenerate : undefined}
                />
              )}

              {isGenerating && <LoadingSkeleton key="loading" />}

              {!isGenerating && result && (
                <OutputPanel
                  key={result.id}
                  result={result}
                  isRefining={isRefining}
                  onRegenerate={handleRegenerate}
                  onRefine={handleRefine}
                  onClear={handleClear}
                  refinedContent={refinedContent}
                />
              )}

              {!isGenerating && !result && !error && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="card p-10 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-brand-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-300 mb-2">Ready to create</h3>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Fill in your topic and settings on the left, then hit Generate to see your content appear here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
