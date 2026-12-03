'use client';

import { create } from 'zustand';
import type {
  BreakpointId,
  ElementNode,
  ElementStyles,
  ElementTag,
  ProjectSnapshot,
  ViewportConfig,
} from '@/types';
import { DEFAULT_SNAPSHOT, LAYOUT_PRESETS } from './presets';

const STORAGE_KEY = 'csslay-project-v1';

interface EditorStore {
  id: string;
  name: string;
  rootId: string;
  nodes: Record<string, ElementNode>;
  selectedId: string | null;
  hoveredId: string | null;
  viewport: ViewportConfig;
  past: ProjectSnapshot[];
  future: ProjectSnapshot[];

  setProjectName: (name: string) => void;
  selectElement: (id: string | null) => void;
  hoverElement: (id: string | null) => void;
  setViewport: (partial: Partial<ViewportConfig>) => void;
  setBreakpoint: (bp: BreakpointId) => void;

  addElement: (parentId: string, tag?: ElementTag) => void;
  removeElement: (id: string) => void;
  duplicateElement: (id: string) => void;
  reorderChildren: (parentId: string, activeId: string, overId: string) => void;
  renameElement: (id: string, name: string) => void;
  updateTextContent: (id: string, textContent: string) => void;
  updateStyle: (
    id: string,
    patch: Partial<ElementStyles>,
    commitHistory?: boolean
  ) => void;
  commitHistory: () => void;

  undo: () => void;
  redo: () => void;
  loadPreset: (presetId: string) => void;
  resetProject: () => void;
  hydrateFromStorage: () => void;
}

function cloneSnapshot(rootId: string, nodes: Record<string, ElementNode>): ProjectSnapshot {
  return {
    rootId,
    nodes: JSON.parse(JSON.stringify(nodes)),
  };
}

function persistSnapshot(name: string, rootId: string, nodes: Record<string, ElementNode>) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ name, rootId, nodes, updatedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

const BREAKPOINT_WIDTHS: Record<BreakpointId, number> = {
  desktop: 1200,
  tablet: 768,
  mobile: 375,
  custom: 960,
};

export const useEditorStore = create<EditorStore>((set, get) => ({
  id: 'default-project',
  name: 'Untitled Layout',
  rootId: DEFAULT_SNAPSHOT.rootId,
  nodes: JSON.parse(JSON.stringify(DEFAULT_SNAPSHOT.nodes)),
  selectedId: 'root',
  hoveredId: null,
  viewport: {
    activeBreakpoint: 'desktop',
    width: 1200,
    height: 700,
    zoom: 1,
  },
  past: [],
  future: [],

  setProjectName: (name) => {
    set({ name });
    const s = get();
    persistSnapshot(name, s.rootId, s.nodes);
  },

  selectElement: (selectedId) => set({ selectedId }),
  hoverElement: (hoveredId) => set({ hoveredId }),

  setViewport: (partial) =>
    set((state) => ({
      viewport: { ...state.viewport, ...partial },
    })),

  setBreakpoint: (bp) =>
    set((state) => ({
      viewport: {
        ...state.viewport,
        activeBreakpoint: bp,
        width: BREAKPOINT_WIDTHS[bp],
      },
    })),

  commitHistory: () =>
    set((state) => ({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
    })),

  addElement: (parentId, tag = 'div') => {
    const state = get();
    const parent = state.nodes[parentId];
    if (!parent) return;

    const newId = `el-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;
    const count = Object.keys(state.nodes).length;

    const newNode: ElementNode = {
      id: newId,
      name: `Box ${count}`,
      tag,
      parentId,
      children: [],
      textContent: `Item ${count}`,
      styles: {
        base: {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '96px',
          padding: '16px',
          backgroundColor: '#FFFFFF',
          color: '#111111',
          borderRadius: '12px',
          border: '1px solid rgba(255, 85, 0, 0.35)',
        },
      },
    };

    const nextNodes: Record<string, ElementNode> = {
      ...state.nodes,
      [newId]: newNode,
      [parentId]: {
        ...parent,
        children: [...parent.children, newId],
      },
    };

    set({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
      nodes: nextNodes,
      selectedId: newId,
    });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  removeElement: (id) => {
    const state = get();
    if (id === state.rootId) return;
    const target = state.nodes[id];
    if (!target || !target.parentId) return;

    const nextNodes = { ...state.nodes };
    const collectDescendants = (nodeId: string, acc: string[]) => {
      acc.push(nodeId);
      const n = nextNodes[nodeId];
      if (n) n.children.forEach((c) => collectDescendants(c, acc));
    };

    const toDelete: string[] = [];
    collectDescendants(id, toDelete);
    toDelete.forEach((delId) => delete nextNodes[delId]);

    const parent = nextNodes[target.parentId];
    if (parent) {
      nextNodes[target.parentId] = {
        ...parent,
        children: parent.children.filter((cid) => cid !== id),
      };
    }

    set({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
      nodes: nextNodes,
      selectedId: target.parentId,
    });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  duplicateElement: (id) => {
    const state = get();
    if (id === state.rootId) return;
    const target = state.nodes[id];
    if (!target || !target.parentId) return;

    const newId = `el-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;
    const copy: ElementNode = {
      ...JSON.parse(JSON.stringify(target)),
      id: newId,
      name: `${target.name} Copy`,
      children: [],
    };

    const parent = state.nodes[target.parentId];
    const idx = parent.children.indexOf(id);
    const nextChildren = [...parent.children];
    nextChildren.splice(idx + 1, 0, newId);

    const nextNodes = {
      ...state.nodes,
      [newId]: copy,
      [target.parentId]: {
        ...parent,
        children: nextChildren,
      },
    };

    set({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
      nodes: nextNodes,
      selectedId: newId,
    });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  reorderChildren: (parentId, activeId, overId) => {
    const state = get();
    const parent = state.nodes[parentId];
    if (!parent) return;
    const oldIndex = parent.children.indexOf(activeId);
    const newIndex = parent.children.indexOf(overId);
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

    const nextChildren = [...parent.children];
    const [moved] = nextChildren.splice(oldIndex, 1);
    nextChildren.splice(newIndex, 0, moved);

    const nextNodes = {
      ...state.nodes,
      [parentId]: {
        ...parent,
        children: nextChildren,
      },
    };

    set({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
      nodes: nextNodes,
    });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  renameElement: (id, name) => {
    const state = get();
    const node = state.nodes[id];
    if (!node) return;
    const nextNodes = {
      ...state.nodes,
      [id]: { ...node, name },
    };
    set({ nodes: nextNodes });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  updateTextContent: (id, textContent) => {
    const state = get();
    const node = state.nodes[id];
    if (!node) return;
    const nextNodes = {
      ...state.nodes,
      [id]: { ...node, textContent },
    };
    set({ nodes: nextNodes });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  updateStyle: (id, patch, commitHistory = true) => {
    const state = get();
    const node = state.nodes[id];
    if (!node) return;

    const bp = state.viewport.activeBreakpoint;
    const bucket: 'base' | 'tablet' | 'mobile' =
      bp === 'tablet' ? 'tablet' : bp === 'mobile' ? 'mobile' : 'base';

    const prevBucket = node.styles[bucket] ?? {};
    const nextNodes = {
      ...state.nodes,
      [id]: {
        ...node,
        styles: {
          ...node.styles,
          [bucket]: {
            ...prevBucket,
            ...patch,
          },
        },
      },
    };

    set({
      ...(commitHistory
        ? {
            past: [
              ...state.past.slice(-29),
              cloneSnapshot(state.rootId, state.nodes),
            ],
            future: [],
          }
        : {}),
      nodes: nextNodes,
    });
    persistSnapshot(state.name, state.rootId, nextNodes);
  },

  undo: () => {
    const state = get();
    if (state.past.length === 0) return;
    const previous = state.past[state.past.length - 1];
    const nextPast = state.past.slice(0, -1);
    const current = cloneSnapshot(state.rootId, state.nodes);

    set({
      rootId: previous.rootId,
      nodes: previous.nodes,
      past: nextPast,
      future: [current, ...state.future],
    });
    persistSnapshot(state.name, previous.rootId, previous.nodes);
  },

  redo: () => {
    const state = get();
    if (state.future.length === 0) return;
    const next = state.future[0];
    const nextFuture = state.future.slice(1);
    const current = cloneSnapshot(state.rootId, state.nodes);

    set({
      rootId: next.rootId,
      nodes: next.nodes,
      past: [...state.past, current],
      future: nextFuture,
    });
    persistSnapshot(state.name, next.rootId, next.nodes);
  },

  loadPreset: (presetId) => {
    const preset = LAYOUT_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const state = get();
    const cloned = cloneSnapshot(preset.snapshot.rootId, preset.snapshot.nodes);
    set({
      past: [...state.past.slice(-29), cloneSnapshot(state.rootId, state.nodes)],
      future: [],
      name: preset.title,
      rootId: cloned.rootId,
      nodes: cloned.nodes,
      selectedId: cloned.rootId,
    });
    persistSnapshot(preset.title, cloned.rootId, cloned.nodes);
  },

  resetProject: () => {
    const cloned = cloneSnapshot(
      DEFAULT_SNAPSHOT.rootId,
      DEFAULT_SNAPSHOT.nodes
    );
    set({
      name: 'Untitled Layout',
      rootId: cloned.rootId,
      nodes: cloned.nodes,
      selectedId: cloned.rootId,
      past: [],
      future: [],
    });
    persistSnapshot('Untitled Layout', cloned.rootId, cloned.nodes);
  },

  hydrateFromStorage: () => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.rootId && parsed?.nodes) {
        set({
          name: parsed.name || 'Untitled Layout',
          rootId: parsed.rootId,
          nodes: parsed.nodes,
          selectedId: parsed.rootId,
        });
      }
    } catch {
      // Ignore malformed storage
    }
  },
}));
