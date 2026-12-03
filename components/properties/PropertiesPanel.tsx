'use client';

import React from 'react';
import { HelpCircle } from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import type { DisplayMode, ElementStyles } from '@/types';

const PROPERTY_GUIDES: Record<string, string> = {
  display: 'Defines whether this container uses Flexbox, CSS Grid, or Block layout.',
  flexDirection: 'Sets the main axis direction (row = horizontal, column = vertical).',
  justifyContent: 'Aligns children along the main axis.',
  alignItems: 'Aligns children along the cross axis.',
  flexWrap: 'Controls whether flex items wrap onto multiple lines.',
  gridTemplateColumns: 'Defines column tracks (e.g., repeat(3, 1fr) or 200px 1fr).',
  gridTemplateRows: 'Defines row tracks (e.g., 160px auto).',
  gap: 'Sets spacing between rows and columns without extra margins.',
  perspective: 'Creates 3D depth for child elements using rotateX/Y or translateZ.',
};

function FieldLabel({ label, guideKey }: { label: string; guideKey?: string }) {
  const guide = guideKey ? PROPERTY_GUIDES[guideKey] : undefined;
  return (
    <div className="mb-1 flex items-center justify-between">
      <span className="text-[11px] font-medium text-[#5C5C5C]">{label}</span>
      {guide && (
        <span title={guide} className="cursor-help text-[#FF5500]/80 hover:text-[#FF5500]">
          <HelpCircle className="h-3 w-3" />
        </span>
      )}
    </div>
  );
}

export function PropertiesPanel() {
  const {
    nodes,
    selectedId,
    viewport,
    renameElement,
    updateTextContent,
    updateStyle,
  } = useEditorStore();

  const node = selectedId ? nodes[selectedId] : null;
  if (!node) {
    return (
      <aside className="flex w-72 shrink-0 items-center justify-center border-l border-black/[0.08] bg-white p-6 text-center text-xs text-[#5C5C5C]">
        Select an element on the canvas or in the Layers tree to edit its CSS
        properties.
      </aside>
    );
  }

  const bp = viewport.activeBreakpoint;
  const bucket: 'base' | 'tablet' | 'mobile' =
    bp === 'tablet' ? 'tablet' : bp === 'mobile' ? 'mobile' : 'base';

  const currentStyles: Partial<ElementStyles> = {
    ...node.styles.base,
    ...(bucket === 'tablet' ? node.styles.tablet : {}),
    ...(bucket === 'mobile' ? { ...node.styles.tablet, ...node.styles.mobile } : {}),
  };

  const parentNode = node.parentId ? nodes[node.parentId] : null;
  const parentDisplay = parentNode?.styles.base.display;
  const isFlexParent =
    parentDisplay === 'flex' || parentDisplay === 'inline-flex';
  const isGridParent =
    parentDisplay === 'grid' || parentDisplay === 'inline-grid';

  const isFlexSelf =
    currentStyles.display === 'flex' || currentStyles.display === 'inline-flex';
  const isGridSelf =
    currentStyles.display === 'grid' || currentStyles.display === 'inline-grid';

  const setProp = <K extends keyof ElementStyles>(
    key: K,
    value: ElementStyles[K]
  ) => {
    updateStyle(node.id, { [key]: value }, true);
  };

  return (
    <aside className="flex w-72 shrink-0 flex-col border-l border-black/[0.08] bg-white">
      <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-3">
        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#111111]">
            Properties
          </h2>
          <p className="text-[10px] font-mono font-semibold text-[#FF5500]">
            Editing: {bucket.toUpperCase()}
          </p>
        </div>
        <span className="rounded-md bg-[#F5F3EE] px-2 py-0.5 font-mono text-[10px] text-[#5C5C5C]">
          &lt;{node.tag}&gt;
        </span>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4 text-xs">
        <section className="space-y-2.5">
          <div>
            <FieldLabel label="Element Name" />
            <input
              type="text"
              value={node.name}
              onChange={(e) => renameElement(node.id, e.target.value)}
              className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2.5 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
            />
          </div>

          {node.children.length === 0 && (
            <div>
              <FieldLabel label="Text Content" />
              <input
                type="text"
                value={node.textContent || ''}
                onChange={(e) => updateTextContent(node.id, e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2.5 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
              />
            </div>
          )}
        </section>

        <section className="space-y-2 border-t border-black/[0.06] pt-4">
          <FieldLabel label="Display Mode" guideKey="display" />
          <div className="grid grid-cols-3 gap-1.5">
            {(['block', 'flex', 'grid'] as DisplayMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setProp('display', mode)}
                className={`rounded-lg py-1.5 font-mono text-[11px] font-medium transition ${
                  currentStyles.display === mode
                    ? 'bg-[#FF5500] text-white shadow-glow'
                    : 'bg-[#F5F3EE] text-[#5C5C5C] hover:text-[#111111]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </section>

        {isFlexSelf && (
          <section className="space-y-3 border-t border-black/[0.06] pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF5500]">
              Flexbox Container
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <FieldLabel label="Direction" guideKey="flexDirection" />
                <select
                  value={currentStyles.flexDirection || 'row'}
                  onChange={(e) =>
                    setProp(
                      'flexDirection',
                      e.target.value as ElementStyles['flexDirection']
                    )
                  }
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
                >
                  <option value="row">row</option>
                  <option value="row-reverse">row-reverse</option>
                  <option value="column">column</option>
                  <option value="column-reverse">column-reverse</option>
                </select>
              </div>

              <div>
                <FieldLabel label="Wrap" guideKey="flexWrap" />
                <select
                  value={currentStyles.flexWrap || 'nowrap'}
                  onChange={(e) =>
                    setProp(
                      'flexWrap',
                      e.target.value as ElementStyles['flexWrap']
                    )
                  }
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
                >
                  <option value="nowrap">nowrap</option>
                  <option value="wrap">wrap</option>
                  <option value="wrap-reverse">wrap-reverse</option>
                </select>
              </div>
            </div>

            <div>
              <FieldLabel label="Justify Content" guideKey="justifyContent" />
              <select
                value={currentStyles.justifyContent || 'flex-start'}
                onChange={(e) =>
                  setProp(
                    'justifyContent',
                    e.target.value as ElementStyles['justifyContent']
                  )
                }
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
              >
                <option value="flex-start">flex-start</option>
                <option value="center">center</option>
                <option value="flex-end">flex-end</option>
                <option value="space-between">space-between</option>
                <option value="space-around">space-around</option>
                <option value="space-evenly">space-evenly</option>
              </select>
            </div>

            <div>
              <FieldLabel label="Align Items" guideKey="alignItems" />
              <select
                value={currentStyles.alignItems || 'stretch'}
                onChange={(e) =>
                  setProp(
                    'alignItems',
                    e.target.value as ElementStyles['alignItems']
                  )
                }
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1.5 text-xs text-[#111111] outline-none focus:border-[#FF5500]"
              >
                <option value="stretch">stretch</option>
                <option value="flex-start">flex-start</option>
                <option value="center">center</option>
                <option value="flex-end">flex-end</option>
                <option value="baseline">baseline</option>
              </select>
            </div>
          </section>
        )}

        {isGridSelf && (
          <section className="space-y-3 border-t border-black/[0.06] pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF5500]">
              CSS Grid Container
            </div>
            <div>
              <FieldLabel
                label="grid-template-columns"
                guideKey="gridTemplateColumns"
              />
              <input
                type="text"
                value={currentStyles.gridTemplateColumns || 'repeat(3, 1fr)'}
                onChange={(e) => setProp('gridTemplateColumns', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2.5 py-1.5 font-mono text-xs text-[#111111] outline-none focus:border-[#FF5500]"
              />
            </div>
            <div>
              <FieldLabel
                label="grid-template-rows"
                guideKey="gridTemplateRows"
              />
              <input
                type="text"
                value={currentStyles.gridTemplateRows || 'auto'}
                onChange={(e) => setProp('gridTemplateRows', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2.5 py-1.5 font-mono text-xs text-[#111111] outline-none focus:border-[#FF5500]"
              />
            </div>
          </section>
        )}

        {isFlexParent && (
          <section className="space-y-2.5 border-t border-black/[0.06] pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
              Flex Item
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <FieldLabel label="Grow" />
                <input
                  type="number"
                  min={0}
                  value={currentStyles.flexGrow ?? 0}
                  onChange={(e) => setProp('flexGrow', Number(e.target.value))}
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
                />
              </div>
              <div>
                <FieldLabel label="Shrink" />
                <input
                  type="number"
                  min={0}
                  value={currentStyles.flexShrink ?? 1}
                  onChange={(e) => setProp('flexShrink', Number(e.target.value))}
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
                />
              </div>
              <div>
                <FieldLabel label="Order" />
                <input
                  type="number"
                  value={currentStyles.order ?? 0}
                  onChange={(e) => setProp('order', Number(e.target.value))}
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
                />
              </div>
            </div>
          </section>
        )}

        {isGridParent && (
          <section className="space-y-2.5 border-t border-black/[0.06] pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
              Grid Item Placement
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <FieldLabel label="grid-column" />
                <input
                  type="text"
                  placeholder="span 2"
                  value={currentStyles.gridColumn || ''}
                  onChange={(e) => setProp('gridColumn', e.target.value)}
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
                />
              </div>
              <div>
                <FieldLabel label="grid-row" />
                <input
                  type="text"
                  placeholder="span 1"
                  value={currentStyles.gridRow || ''}
                  onChange={(e) => setProp('gridRow', e.target.value)}
                  className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
                />
              </div>
            </div>
          </section>
        )}

        <section className="space-y-2.5 border-t border-black/[0.06] pt-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5C5C]">
            Sizing &amp; Spacing
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <FieldLabel label="Width" />
              <input
                type="text"
                placeholder="auto"
                value={currentStyles.width || ''}
                onChange={(e) => setProp('width', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="Min Height" />
              <input
                type="text"
                placeholder="120px"
                value={currentStyles.minHeight || ''}
                onChange={(e) => setProp('minHeight', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="Padding" />
              <input
                type="text"
                placeholder="20px"
                value={currentStyles.padding || ''}
                onChange={(e) => setProp('padding', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="Gap" guideKey="gap" />
              <input
                type="text"
                placeholder="16px"
                value={currentStyles.gap || ''}
                onChange={(e) => setProp('gap', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
          </div>
        </section>

        <section className="space-y-2.5 border-t border-black/[0.06] pt-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF5500]">
            3D Perspective &amp; Transform
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <FieldLabel label="Perspective" guideKey="perspective" />
              <input
                type="text"
                placeholder="900px"
                value={currentStyles.perspective || ''}
                onChange={(e) => setProp('perspective', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="rotateX" />
              <input
                type="text"
                placeholder="0deg"
                value={currentStyles.rotateX || ''}
                onChange={(e) => setProp('rotateX', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="rotateY" />
              <input
                type="text"
                placeholder="0deg"
                value={currentStyles.rotateY || ''}
                onChange={(e) => setProp('rotateY', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
            <div>
              <FieldLabel label="translateZ" />
              <input
                type="text"
                placeholder="0px"
                value={currentStyles.translateZ || ''}
                onChange={(e) => setProp('translateZ', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
          </div>
        </section>

        <section className="space-y-2.5 border-t border-black/[0.06] pt-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5C5C]">
            Appearance
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <FieldLabel label="Background" />
              <div className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1">
                <input
                  type="color"
                  value={
                    currentStyles.backgroundColor?.startsWith('#')
                      ? currentStyles.backgroundColor
                      : '#FFFFFF'
                  }
                  onChange={(e) => setProp('backgroundColor', e.target.value)}
                  className="h-4 w-4 cursor-pointer rounded border-0 bg-transparent"
                />
                <input
                  type="text"
                  value={currentStyles.backgroundColor || ''}
                  onChange={(e) => setProp('backgroundColor', e.target.value)}
                  className="w-full bg-transparent font-mono text-[11px] text-[#111111] outline-none"
                />
              </div>
            </div>
            <div>
              <FieldLabel label="Radius" />
              <input
                type="text"
                placeholder="14px"
                value={currentStyles.borderRadius || ''}
                onChange={(e) => setProp('borderRadius', e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-[#F5F3EE] px-2 py-1 font-mono text-xs text-[#111111]"
              />
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
}
