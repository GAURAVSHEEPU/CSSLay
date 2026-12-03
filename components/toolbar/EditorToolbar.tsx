'use client';

import React from 'react';
import Link from 'next/link';
import {
  Download,
  Eye,
  Layers,
  Monitor,
  Pencil,
  Redo2,
  RotateCcw,
  Smartphone,
  Tablet,
  Undo2,
} from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import { generateCSS } from '@/generators/css-generator';
import { generateHTML } from '@/generators/html-generator';
import type { BreakpointId } from '@/types';

interface EditorToolbarProps {
  previewMode: boolean;
  onTogglePreview: () => void;
}

export function EditorToolbar({
  previewMode,
  onTogglePreview,
}: EditorToolbarProps) {
  const {
    name,
    setProjectName,
    viewport,
    setBreakpoint,
    setViewport,
    undo,
    redo,
    past,
    future,
    rootId,
    nodes,
    resetProject,
  } = useEditorStore();

  const handleExport = () => {
    const htmlBody = generateHTML({ rootId, nodes });
    const css = generateCSS({ rootId, nodes });

    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
  <style>
    * { box-sizing: border-box; margin: 0; }
    body { background: #F5F3EE; color: #111111; font-family: system-ui, sans-serif; padding: 24px; }
${css}
  </style>
</head>
<body>
${htmlBody}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'csslay-layout'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const breakpoints: Array<{
    id: BreakpointId;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: 'desktop', label: 'Desktop', icon: <Monitor className="h-3.5 w-3.5" /> },
    { id: 'tablet', label: 'Tablet', icon: <Tablet className="h-3.5 w-3.5" /> },
    { id: 'mobile', label: 'Mobile', icon: <Smartphone className="h-3.5 w-3.5" /> },
  ];

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-black/[0.08] bg-[#F5F3EE] px-4">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          title="Back to Landing Page"
          className="flex items-center gap-2 rounded-lg px-2 py-1 transition hover:bg-black/5"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111111]">
            <Layers className="h-3.5 w-3.5 text-[#FF5500]" />
          </div>
          <span className="font-display text-sm font-bold text-[#111111]">
            CSS<span className="text-[#FF5500]">lay</span>
          </span>
        </Link>

        <span className="text-black/20">/</span>

        <input
          type="text"
          value={name}
          onChange={(e) => setProjectName(e.target.value)}
          aria-label="Project Name"
          className="w-40 rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-semibold text-[#111111] outline-none transition focus:border-[#FF5500]/50 focus:bg-white"
        />
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <div className="flex items-center rounded-xl border border-black/[0.08] bg-white p-1 shadow-sm">
          {breakpoints.map((bp) => {
            const active = viewport.activeBreakpoint === bp.id;
            return (
              <button
                key={bp.id}
                onClick={() => setBreakpoint(bp.id)}
                title={`${bp.label} Viewport`}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-[#FF5500] text-white shadow-glow'
                    : 'text-[#5C5C5C] hover:text-[#111111]'
                }`}
              >
                {bp.icon}
                <span className="hidden lg:inline">{bp.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-black/[0.08] bg-white px-2.5 py-1 text-xs text-[#5C5C5C]">
          <input
            type="number"
            min={280}
            max={1920}
            value={viewport.width}
            onChange={(e) =>
              setViewport({
                activeBreakpoint: 'custom',
                width: Math.max(280, Math.min(1920, Number(e.target.value) || 375)),
              })
            }
            className="w-12 bg-transparent text-right font-mono text-[#111111] outline-none"
          />
          <span>px</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-lg border border-black/[0.08] bg-white p-0.5">
          <button
            onClick={undo}
            disabled={past.length === 0}
            title="Undo"
            className="rounded-md p-1.5 text-[#5C5C5C] transition hover:text-[#111111] disabled:opacity-30"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={redo}
            disabled={future.length === 0}
            title="Redo"
            className="rounded-md p-1.5 text-[#5C5C5C] transition hover:text-[#111111] disabled:opacity-30"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          onClick={resetProject}
          title="Reset to Default"
          className="rounded-lg border border-black/[0.08] bg-white p-2 text-[#5C5C5C] transition hover:border-black/20 hover:text-[#111111]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        <button
          onClick={onTogglePreview}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            previewMode
              ? 'border-[#FF5500] bg-[#FF5500]/10 text-[#FF5500]'
              : 'border-black/[0.08] bg-white text-[#111111] hover:border-black/25'
          }`}
        >
          {previewMode ? (
            <>
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              Preview
            </>
          )}
        </button>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 rounded-full bg-[#FF5500] px-4 py-1.5 text-xs font-semibold text-white shadow-glow transition hover:bg-[#FF6B1A]"
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
      </div>
    </header>
  );
}
