import React from "react";
import { Check, Zap, BookOpen, TrendingUp, Briefcase, Flame, Heart, BarChart2, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { StylePreset } from "../types";

interface StylePresetCardProps {
  preset: StylePreset;
  selected: boolean;
  onSelect: (id: string) => void;
}

const styleIcons: Record<string, React.ReactNode> = {
  "alex-hormozi-inspired": <Flame className="w-5 h-5" />,
  "ali-abdaal-inspired": <BookOpen className="w-5 h-5" />,
  "mrbeast-energy-inspired": <Zap className="w-5 h-5" />,
  "justin-welsh-inspired": <Heart className="w-5 h-5" />,
  "codie-sanchez-inspired": <BarChart2 className="w-5 h-5" />,
  "storytelling-creator-inspired": <TrendingUp className="w-5 h-5" />,
  "minimal-corporate-style": <Briefcase className="w-5 h-5" />,
  "viral-short-form-style": <Share2 className="w-5 h-5" />,
};

const energyColors: Record<string, string> = {
  calm: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  moderate: "bg-green-500/10 text-green-400 border-green-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  electric: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

export const StylePresetCard: React.FC<StylePresetCardProps> = ({ preset, selected, onSelect }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(selected ? "" : preset.id)}
      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
        selected
          ? "border-brand-500/60 bg-brand-500/10 shadow-lg shadow-brand-500/10"
          : "border-slate-800/60 bg-slate-900/60 hover:border-slate-700/80 hover:bg-slate-900"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              selected ? "bg-brand-500/20 text-brand-400" : "bg-slate-800 text-slate-400"
            }`}
          >
            {styleIcons[preset.id] ?? <Zap className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`font-semibold text-sm leading-tight ${selected ? "text-brand-300" : "text-slate-200"}`}>
              {preset.name}
            </p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">{preset.description}</p>
          </div>
        </div>
        {selected && (
          <div className="w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-white" />
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className={`badge border ${energyColors[preset.energyLevel]}`}>
          ⚡ {preset.energyLevel}
        </span>
        {preset.traits.slice(0, 2).map((trait) => (
          <span key={trait} className="badge bg-slate-800/80 text-slate-400 border border-slate-700/40">
            {trait}
          </span>
        ))}
      </div>

      <p className="mt-2.5 text-xs text-slate-600 italic leading-relaxed">{preset.idealUseCase}</p>
    </motion.button>
  );
};
