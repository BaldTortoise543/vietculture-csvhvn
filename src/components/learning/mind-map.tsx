"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight, GitBranch } from "lucide-react";
import type { MindMapNode } from "@/types/course";
import { cn } from "@/lib/utils";

function MindMapBranch({
  node,
  depth = 0,
}: {
  node: MindMapNode;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  return (
    <div className={cn("relative", depth > 0 && "ml-5 pl-4 border-l border-violet-200")}>
      <div
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm transition-all my-1.5",
          depth === 0
            ? "bg-violet-600 text-white font-semibold shadow-sm"
            : depth === 1
            ? "bg-violet-50 text-violet-900 font-medium border border-violet-200/80 cursor-pointer hover:bg-violet-100/70"
            : "bg-white text-slate-700 border border-slate-200/80 hover:border-blue-300"
        )}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="h-4 w-4 shrink-0 opacity-80" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 opacity-80" />
          )
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
        )}
        <span>{node.label}</span>
      </div>

      {hasChildren && expanded && (
        <div className="mt-0.5 space-y-0.5">
          {node.children!.map((child) => (
            <MindMapBranch key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function MindMap({ root }: { root: MindMapNode }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 overflow-x-auto">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3">
        <GitBranch className="h-3.5 w-3.5 text-violet-600" />
        <span>Nhấp vào từng nhánh để thu gọn hoặc mở rộng sơ đồ tư duy</span>
      </div>
      <MindMapBranch node={root} depth={0} />
    </div>
  );
}
