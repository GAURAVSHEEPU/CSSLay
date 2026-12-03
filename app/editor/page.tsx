'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { EditorToolbar } from '@/components/toolbar/EditorToolbar';
import { LeftSidebar } from '@/components/sidebar/LeftSidebar';
import { EditorCanvas } from '@/components/canvas/EditorCanvas';
import { IframePreview } from '@/components/preview/IframePreview';
import { PropertiesPanel } from '@/components/properties/PropertiesPanel';
import { CodeEditorPanel } from '@/components/code-editor/CodeEditorPanel';
import { useEditorStore } from '@/store/editor-store';

function EditorWorkspace() {
  const [mounted, setMounted] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const searchParams = useSearchParams();
  const presetParam = searchParams.get('preset');

  const { loadPreset, hydrateFromStorage } = useEditorStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (presetParam) {
      loadPreset(presetParam);
    } else {
      hydrateFromStorage();
    }
  }, [mounted, presetParam, loadPreset, hydrateFromStorage]);

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F5F3EE] font-mono text-xs text-[#FF5500]">
        Loading CSSlay Studio...
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#F5F3EE] text-[#111111]">
      <EditorToolbar
        previewMode={previewMode}
        onTogglePreview={() => setPreviewMode((p) => !p)}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <LeftSidebar />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {previewMode ? <IframePreview /> : <EditorCanvas />}
          <CodeEditorPanel />
        </div>

        <PropertiesPanel />
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#F5F3EE] font-mono text-xs text-[#FF5500]">
          Loading CSSlay Studio...
        </div>
      }
    >
      <EditorWorkspace />
    </Suspense>
  );
}
