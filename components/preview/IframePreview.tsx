'use client';

import React, { useMemo } from 'react';
import { useEditorStore } from '@/store/editor-store';
import { generateCSS } from '@/generators/css-generator';
import { generateHTML } from '@/generators/html-generator';

export function IframePreview() {
  const { rootId, nodes, viewport } = useEditorStore();

  const srcDoc = useMemo(() => {
    const html = generateHTML({ rootId, nodes });
    const css = generateCSS({ rootId, nodes });
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background: #F5F3EE;
      color: #111111;
      font-family: Inter, system-ui, sans-serif;
    }
    ${css}
  </style>
</head>
<body>${html}</body>
</html>`;
  }, [rootId, nodes]);

  return (
    <div className="flex flex-1 items-start justify-center overflow-auto bg-[#F5F3EE] bg-grid-pattern p-8">
      <div
        style={{ width: `${viewport.width}px` }}
        className="overflow-hidden rounded-2xl border border-[#FF5500]/30 bg-white shadow-soft transition-all duration-300"
      >
        <div className="flex items-center justify-between border-b border-black/[0.08] bg-[#EAE6DF] px-4 py-2 text-[11px] font-mono text-[#5C5C5C]">
          <span>Sandboxed Preview</span>
          <span>{viewport.width}px</span>
        </div>
        <iframe
          title="CSSlay Live Preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          className="h-[540px] w-full border-0 bg-[#F5F3EE]"
        />
      </div>
    </div>
  );
}
