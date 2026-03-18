import React, { useState } from "react";
import { Wand2, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ContentType,
  Tone,
  ContentLength,
  GenerateRequest,
  StylePreset,
  CONTENT_TYPE_LABELS,
  TONE_LABELS,
  LENGTH_LABELS,
} from "../types";
import { StylePresetCard } from "./StylePresetCard";

interface GeneratorFormProps {
  styles: StylePreset[];
  isLoading: boolean;
  onSubmit: (req: GenerateRequest) => void;
}

const contentTypes: ContentType[] = [
  "youtube_script",
  "linkedin_post",
  "twitter_thread",
  "instagram_caption",
  "blog_intro",
  "cold_email",
];

const tones: Tone[] = ["professional", "casual", "persuasive", "educational", "viral", "storytelling"];
const lengths: ContentLength[] = ["short", "medium", "long"];

const toneEmojis: Record<Tone, string> = {
  professional: "💼",
  casual: "😊",
  persuasive: "🎯",
  educational: "📚",
  viral: "🔥",
  storytelling: "📖",
};

const contentTypeEmojis: Record<ContentType, string> = {
  youtube_script: "🎬",
  linkedin_post: "💼",
  twitter_thread: "🐦",
  instagram_caption: "📸",
  blog_intro: "✍️",
  cold_email: "📧",
};

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ styles, isLoading, onSubmit }) => {
  const [topic, setTopic] = useState("");
  const [contentType, setContentType] = useState<ContentType>("linkedin_post");
  const [tone, setTone] = useState<Tone>("professional");
  const [length, setLength] = useState<ContentLength>("medium");
  const [creatorStyle, setCreatorStyle] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [additionalContext, setAdditionalContext] = useState("");
  const [platformGoal, setPlatformGoal] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showStyles, setShowStyles] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onSubmit({
      topic: topic.trim(),
      contentType,
      tone,
      length,
      creatorStyle: creatorStyle || undefined,
      targetAudience: targetAudience || undefined,
      additionalContext: additionalContext || undefined,
      platformGoal: platformGoal || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Topic */}
      <div className="card p-5">
        <label className="label">
          What do you want to create content about?
          <span className="text-red-400 ml-1">*</span>
        </label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Why most people fail at building habits, and the 3-step system that actually works..."
          rows={3}
          className="input-field resize-none"
          required
        />
        <p className="text-xs text-slate-600 mt-2">{topic.length}/500 characters</p>
      </div>

      {/* Content Type */}
      <div className="card p-5">
        <label className="label">Content Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {contentTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setContentType(type)}
              className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 text-left ${
                contentType === type
                  ? "border-brand-500/60 bg-brand-500/10 text-brand-300"
                  : "border-slate-700/60 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:text-slate-300"
              }`}
            >
              <span className="mr-2">{contentTypeEmojis[type]}</span>
              {CONTENT_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      </div>

      {/* Tone & Length */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <label className="label">Tone</label>
          <div className="grid grid-cols-2 gap-2">
            {tones.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={`p-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  tone === t
                    ? "border-brand-500/60 bg-brand-500/10 text-brand-300"
                    : "border-slate-700/60 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:text-slate-300"
                }`}
              >
                <span className="mr-1.5">{toneEmojis[t]}</span>
                {TONE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <label className="label">Content Length</label>
          <div className="space-y-2">
            {lengths.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLength(l)}
                className={`w-full p-3 rounded-xl border text-sm font-medium transition-all duration-200 text-left ${
                  length === l
                    ? "border-brand-500/60 bg-brand-500/10 text-brand-300"
                    : "border-slate-700/60 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:text-slate-300"
                }`}
              >
                <span className="font-semibold">{LENGTH_LABELS[l]}</span>
                <span className="text-xs ml-2 opacity-60">
                  {l === "short" ? "~200 words" : l === "medium" ? "~400 words" : "~700+ words"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Creator Style */}
      <div className="card p-5">
        <button
          type="button"
          onClick={() => setShowStyles((v) => !v)}
          className="w-full flex items-center justify-between"
        >
          <div>
            <p className="label mb-0">
              Creator-Inspired Style
              <span className="ml-2 badge bg-slate-800 text-slate-500 border border-slate-700/40">Optional</span>
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {creatorStyle
                ? `Selected: ${styles.find((s) => s.id === creatorStyle)?.name}`
                : "Apply a writing style inspired by top creators"}
            </p>
          </div>
          {showStyles ? (
            <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
          )}
        </button>

        <AnimatePresence>
          {showStyles && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {styles.map((preset) => (
                  <StylePresetCard
                    key={preset.id}
                    preset={preset}
                    selected={creatorStyle === preset.id}
                    onSelect={setCreatorStyle}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Advanced Options */}
      <div className="card p-5">
        <button
          type="button"
          onClick={() => setShowAdvanced((v) => !v)}
          className="w-full flex items-center justify-between"
        >
          <div>
            <p className="label mb-0">
              Advanced Options
              <span className="ml-2 badge bg-slate-800 text-slate-500 border border-slate-700/40">Optional</span>
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Target audience, platform goal, additional context</p>
          </div>
          {showAdvanced ? (
            <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
          )}
        </button>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-4">
                <div>
                  <label className="label">Target Audience</label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g. Early-stage founders, fitness enthusiasts over 30..."
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Platform Goal</label>
                  <input
                    type="text"
                    value={platformGoal}
                    onChange={(e) => setPlatformGoal(e.target.value)}
                    placeholder="e.g. Drive newsletter signups, increase engagement, generate leads..."
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Additional Context</label>
                  <textarea
                    value={additionalContext}
                    onChange={(e) => setAdditionalContext(e.target.value)}
                    placeholder="Any extra details, data points, or specific angles you want included..."
                    rows={3}
                    className="input-field resize-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || !topic.trim()}
        className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-base"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating your content...
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            Generate Content
          </>
        )}
      </button>
    </form>
  );
};
