import React from "react";

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="card p-6 space-y-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg shimmer" />
        <div className="h-5 w-40 rounded-lg shimmer" />
      </div>

      <div className="space-y-3">
        <div className="h-4 w-3/4 rounded-lg shimmer" />
        <div className="h-4 w-full rounded-lg shimmer" />
        <div className="h-4 w-5/6 rounded-lg shimmer" />
        <div className="h-4 w-full rounded-lg shimmer" />
        <div className="h-4 w-2/3 rounded-lg shimmer" />
      </div>

      <div className="pt-2 space-y-3">
        <div className="h-4 w-full rounded-lg shimmer" />
        <div className="h-4 w-4/5 rounded-lg shimmer" />
        <div className="h-4 w-full rounded-lg shimmer" />
        <div className="h-4 w-3/4 rounded-lg shimmer" />
      </div>

      <div className="pt-4 flex gap-3">
        <div className="h-9 w-28 rounded-xl shimmer" />
        <div className="h-9 w-24 rounded-xl shimmer" />
        <div className="h-9 w-20 rounded-xl shimmer" />
      </div>
    </div>
  );
};
