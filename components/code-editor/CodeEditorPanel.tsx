'use client';

import React, { useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { css as cssLang } from '@codemirror/lang-css';
import { html as htmlLang } from '@codemirror/lang-html';
import { oneDark } from '@codemirror/theme-one-dark';
import { Check, ChevronDown, ChevronUp, Code2, Copy } from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import { generateCSS } from '@/generators/css-generator';
import { generateHTML } from '@/generators/html-generator';

export function CodeEditorPanel() {
  const [activeTab, setActiveTab] = useState<'css' | 'html'>('css');
  const [collapsed, setCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);

  const { rootId, nodes } = useEditorStore();

  const generatedCSS = useMemo(
    () => generateCSS({ rootId, nodes }),
    [rootId, nodes]
  );
  const generatedHTML = useMemo(
    () => generateHTML({ rootId, nodes }),
    [rootId, nodes]
  );

  const code = activeTab === 'css' ? generatedCSS : generatedHTML;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section className="flex shrink-0 flex-col border-t border-black/[0.1] bg-[#111111]">
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#161616] px-4 py-1.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Code2 className="h-3.5 w-3.5 text-[#FF5500]" />
            Generated Code
          </div>

          <div className="flex items-center rounded-lg bg-[#0A0A0A] p-0.5 text-[11px]">
            <button
              onClick={() => setActiveTab('css')}
              className={`rounded-md px-2.5 py-0.5 font-mono transition ${
                activeTab === 'css'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              styles.css
            </button>
            <button
              onClick={() => setActiveTab('html')}
              className={`rounded-md px-2.5 py-0.5 font-mono transition ${
                activeTab === 'html'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              index.html
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111111] px-2.5 py-1 text-[11px] font-medium text-white transition hover:border-[#FF5500]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-[#FF5500]" />
                Copy {activeTab.toUpperCase()}
              </>
            )}
          </button>

          <button
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Expand Code Panel' : 'Collapse Code Panel'}
            className="rounded-lg p-1 text-[#9CA3AF] hover:bg-white/10 hover:text-[#F5F5F5]"
          >
            {collapsed ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="h-48 overflow-auto bg-[#111318]">
          <CodeMirror
            value={code}
            height="192px"
            theme={oneDark}
            editable={false}
            extensions={[activeTab === 'css' ? cssLang() : htmlLang()]}
            basicSetup={{
              lineNumbers: true,
              foldGutter: false,
              highlightActiveLine: false,
            }}
          />
        </div>
      )}
    </section>
  );
}
