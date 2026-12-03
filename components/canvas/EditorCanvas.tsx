'use client';

import React from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import type { BreakpointId, ElementNode, ElementStyles } from '@/types';

function resolveStyles(
  node: ElementNode,
  bp: BreakpointId
): React.CSSProperties {
  const base = node.styles.base || {};
  const tablet = bp === 'tablet' || bp === 'mobile' ? node.styles.tablet || {} : {};
  const mobile = bp === 'mobile' ? node.styles.mobile || {} : {};
  const merged: Partial<ElementStyles> = { ...base, ...tablet, ...mobile };

  const transforms: string[] = [];
  if (merged.rotateX && merged.rotateX !== '0deg') {
    transforms.push(`rotateX(${merged.rotateX})`);
  }
  if (merged.rotateY && merged.rotateY !== '0deg') {
    transforms.push(`rotateY(${merged.rotateY})`);
  }
  if (merged.rotateZ && merged.rotateZ !== '0deg') {
    transforms.push(`rotateZ(${merged.rotateZ})`);
  }
  if (merged.translateZ && merged.translateZ !== '0px') {
    transforms.push(`translateZ(${merged.translateZ})`);
  }

  const style: React.CSSProperties = {};
  const directKeys: Array<keyof React.CSSProperties & keyof ElementStyles> = [
    'display',
    'width',
    'height',
    'minWidth',
    'maxWidth',
    'minHeight',
    'maxHeight',
    'padding',
    'margin',
    'flexDirection',
    'justifyContent',
    'alignItems',
    'alignContent',
    'flexWrap',
    'flexGrow',
    'flexShrink',
    'flexBasis',
    'alignSelf',
    'order',
    'gridTemplateColumns',
    'gridTemplateRows',
    'gridAutoFlow',
    'justifyItems',
    'gridColumn',
    'gridRow',
    'justifySelf',
    'backgroundColor',
    'color',
    'borderRadius',
    'border',
    'boxShadow',
    'opacity',
    'perspective',
    'transformStyle',
  ];

  for (const key of directKeys) {
    const val = merged[key];
    if (val !== undefined && val !== '') {
      (style as Record<string, unknown>)[key] = val;
    }
  }

  // Avoid mixing shorthand `gap` with `rowGap`/`columnGap`
  if (merged.rowGap || merged.columnGap) {
    if (merged.rowGap) style.rowGap = merged.rowGap;
    if (merged.columnGap) style.columnGap = merged.columnGap;
  } else if (merged.gap) {
    style.gap = merged.gap;
  }

  if (transforms.length > 0) {
    style.transform = transforms.join(' ');
  }

  return style;
}

function CanvasNode({ nodeId }: { nodeId: string }) {
  const {
    nodes,
    rootId,
    selectedId,
    hoveredId,
    viewport,
    selectElement,
    hoverElement,
  } = useEditorStore();

  const node = nodes[nodeId];
  const isRoot = nodeId === rootId;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: nodeId, disabled: isRoot });

  if (!node || node.hidden) return null;

  const isSelected = selectedId === nodeId;
  const isHovered = hoveredId === nodeId && !isSelected;
  const resolved = resolveStyles(node, viewport.activeBreakpoint);

  const dndTransform = transform ? CSS.Transform.toString(transform) : '';
  const combinedTransform =
    [resolved.transform, dndTransform].filter(Boolean).join(' ') || undefined;

  const Tag = node.tag as 'div';

  return (
    <Tag
      ref={setNodeRef}
      style={{
        ...resolved,
        transform: combinedTransform,
        transition: transition || 'box-shadow 0.2s ease, outline 0.15s ease',
        opacity: isDragging ? 0.55 : resolved.opacity,
        position: 'relative',
      }}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        selectElement(nodeId);
      }}
      onMouseEnter={(e: React.MouseEvent) => {
        e.stopPropagation();
        hoverElement(nodeId);
      }}
      onMouseLeave={(e: React.MouseEvent) => {
        e.stopPropagation();
        hoverElement(null);
      }}
      className={`cursor-pointer select-none ${
        isSelected
          ? 'ring-2 ring-[#FF5500] ring-offset-2 ring-offset-[#F5F3EE]'
          : isHovered
          ? 'ring-1 ring-[#FF5500]/60'
          : ''
      }`}
    >
      {/* Floating Drag Handle & Badge for Selected/Hovered Elements */}
      {(isSelected || isHovered) && !isRoot && (
        <span
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="absolute -top-3 left-2 z-30 inline-flex cursor-grab items-center gap-1 rounded-md bg-[#FF5500] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-md active:cursor-grabbing"
        >
          <GripVertical className="h-2.5 w-2.5" />
          {node.name}
        </span>
      )}

      {node.children.length > 0 ? (
        <SortableContext items={node.children} strategy={rectSortingStrategy}>
          {node.children.map((childId) => (
            <CanvasNode key={childId} nodeId={childId} />
          ))}
        </SortableContext>
      ) : (
        <span className="pointer-events-none text-xs font-medium">
          {node.textContent || node.name}
        </span>
      )}
    </Tag>
  );
}

export function EditorCanvas() {
  const { rootId, nodes, viewport, reorderChildren, selectElement } =
    useEditorStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeNode = nodes[String(active.id)];
    if (!activeNode?.parentId) return;

    reorderChildren(activeNode.parentId, String(active.id), String(over.id));
  };

  return (
    <div
      onClick={() => selectElement(rootId)}
      className="flex flex-1 items-start justify-center overflow-auto bg-[#F5F3EE] bg-grid-pattern p-8"
    >
      <div
        style={{ width: `${viewport.width}px` }}
        className="min-h-[460px] max-w-full rounded-2xl border border-black/[0.08] bg-white/80 p-5 shadow-soft transition-all duration-300"
      >
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-[#5C5C5C]">
          <span>
            Viewport: <strong className="text-[#FF5500]">{viewport.activeBreakpoint}</strong> ({viewport.width}px)
          </span>
          <span>Click any element to inspect · Drag badge to reorder</span>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <CanvasNode nodeId={rootId} />
        </DndContext>
      </div>
    </div>
  );
}
