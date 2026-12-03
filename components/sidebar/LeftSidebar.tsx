'use client';

import React, { useState } from 'react';
import {
  Box,
  ChevronRight,
  Copy,
  Layers,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import { LAYOUT_PRESETS } from '@/store/presets';

export function LeftSidebar() {
  const [tab, setTab] = useState<'layers' | 'presets'>('layers');
  const {
    rootId,
    nodes,
    selectedId,
    selectElement,
    hoverElement,
    addElement,
    removeElement,
    duplicateElement,
    loadPreset,
  } = useEditorStore();

  const renderTree = (nodeId: string, depth = 0) => {
    const node = nodes[nodeId];
    if (!node) return null;
    const isSelected = selectedId === nodeId;
    const isRoot = nodeId === rootId;

    return (
      <div key={nodeId}>
        <div
          onClick={() => selectElement(nodeId)}
          onMouseEnter={() => hoverElement(nodeId)}
          onMouseLeave={() => hoverElement(null)}
          style={{ paddingLeft: `${depth * 14 + 10}px` }}
          className={`group flex cursor-pointer items-center justify-between rounded-lg py-1.5 pr-2 text-xs transition ${
            isSelected
              ? 'bg-[#FF5500]/12 text-[#111111] ring-1 ring-[#FF5500]/50'
              : 'text-[#5C5C5C] hover:bg-[#F5F3EE] hover:text-[#111111]'
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            {node.children.length > 0 ? (
              <ChevronRight className="h-3 w-3 shrink-0 rotate-90 text-[#FF5500]" />
            ) : (
              <Box className="h-3 w-3 shrink-0 opacity-60" />
            )}
            <span className="truncate font-medium">{node.name}</span>
            <span className="rounded bg-black/[0.05] px-1 py-0.5 font-mono text-[10px] text-[#5C5C5C]">
              {node.tag}
            </span>
          </div>

          <div className="flex items-center gap-0.5 opacity-0 transition group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addElement(nodeId);
              }}
              title="Add Child Element"
              className="rounded p-1 hover:bg-[#FF5500] hover:text-white"
            >
              <Plus className="h-3 w-3" />
            </button>
            {!isRoot && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    duplicateElement(nodeId);
                  }}
                  title="Duplicate"
                  className="rounded p-1 hover:bg-black/10 hover:text-[#111111]"
                >
                  <Copy className="h-3 w-3" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeElement(nodeId);
                  }}
                  title="Delete"
                  className="rounded p-1 hover:bg-red-500/15 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </>
            )}
          </div>
        </div>

        {node.children.map((childId) => renderTree(childId, depth + 1))}
      </div>
    );
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-black/[0.08] bg-white">
      <div className="flex border-b border-black/[0.08] p-2">
        <button
          onClick={() => setTab('layers')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
            tab === 'layers'
              ? 'bg-[#F5F3EE] text-[#111111]'
              : 'text-[#5C5C5C] hover:text-[#111111]'
          }`}
        >
          <Layers className="h-3.5 w-3.5 text-[#FF5500]" />
          Layers
        </button>
        <button
          onClick={() => setTab('presets')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
            tab === 'presets'
              ? 'bg-[#F5F3EE] text-[#111111]'
              : 'text-[#5C5C5C] hover:text-[#111111]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FF5500]" />
          Presets
        </button>
      </div>

      {tab === 'layers' ? (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5C5C]">
              Element Tree
            </span>
            <button
              onClick={() => addElement(selectedId || rootId)}
              className="inline-flex items-center gap-1 rounded-full bg-[#FF5500]/10 px-2.5 py-1 text-[11px] font-semibold text-[#FF5500] transition hover:bg-[#FF5500] hover:text-white"
            >
              <Plus className="h-3 w-3" />
              Add Box
            </button>
          </div>
          <div className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-4">
            {renderTree(rootId)}
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {LAYOUT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => loadPreset(preset.id)}
              className="group w-full rounded-2xl border border-black/[0.08] bg-[#F5F3EE] p-3 text-left transition hover:-translate-y-0.5 hover:border-[#FF5500]/60 hover:shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-[#111111]">
                  {preset.title}
                </span>
                <span className="rounded-full bg-[#FF5500]/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FF5500]">
                  {preset.category}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C5C5C]">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
