export type BreakpointId = 'desktop' | 'tablet' | 'mobile' | 'custom';

export interface ViewportConfig {
  activeBreakpoint: BreakpointId;
  width: number;
  height: number;
  zoom: number;
}

export type DisplayMode =
  | 'block'
  | 'flex'
  | 'inline-flex'
  | 'grid'
  | 'inline-grid';

export interface FlexContainerProps {
  flexDirection: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  justifyContent:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'baseline';
  alignContent:
    | 'stretch'
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around';
  flexWrap: 'nowrap' | 'wrap' | 'wrap-reverse';
}

export interface FlexItemProps {
  flexGrow: number;
  flexShrink: number;
  flexBasis: string;
  alignSelf: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
  order: number;
}

export interface GridContainerProps {
  gridTemplateColumns: string;
  gridTemplateRows: string;
  gridAutoFlow: 'row' | 'column' | 'dense' | 'row dense' | 'column dense';
  justifyItems: 'stretch' | 'start' | 'end' | 'center';
}

export interface GridItemProps {
  gridColumn: string;
  gridRow: string;
  justifySelf: 'auto' | 'start' | 'end' | 'center' | 'stretch';
}

export interface Transform3DProps {
  perspective: string;
  rotateX: string;
  rotateY: string;
  rotateZ: string;
  translateZ: string;
  transformStyle: 'flat' | 'preserve-3d';
}

export interface BoxStyleProps {
  display: DisplayMode;
  width: string;
  height: string;
  minWidth: string;
  maxWidth: string;
  minHeight: string;
  maxHeight: string;
  padding: string;
  margin: string;
  gap: string;
  rowGap: string;
  columnGap: string;
  backgroundColor: string;
  color: string;
  borderRadius: string;
  border: string;
  boxShadow: string;
  opacity: number;
}

export type ElementStyles = BoxStyleProps &
  FlexContainerProps &
  FlexItemProps &
  GridContainerProps &
  GridItemProps &
  Transform3DProps;

export interface ElementStyleMap {
  base: Partial<ElementStyles>;
  tablet?: Partial<ElementStyles>;
  mobile?: Partial<ElementStyles>;
}

export type ElementTag =
  | 'div'
  | 'section'
  | 'header'
  | 'main'
  | 'footer'
  | 'article'
  | 'button'
  | 'span';

export interface ElementNode {
  id: string;
  name: string;
  tag: ElementTag;
  parentId: string | null;
  children: string[];
  textContent?: string;
  styles: ElementStyleMap;
  locked?: boolean;
  hidden?: boolean;
}

export interface ProjectSnapshot {
  rootId: string;
  nodes: Record<string, ElementNode>;
}

export interface ProjectState extends ProjectSnapshot {
  id: string;
  name: string;
  selectedId: string | null;
  hoveredId: string | null;
  viewport: ViewportConfig;
  updatedAt: number;
}

export interface HistoryState {
  past: ProjectSnapshot[];
  future: ProjectSnapshot[];
  maxSteps: number;
}

export type PresetCategory = 'flexbox' | 'grid' | 'responsive' | '3d-card';

export interface LayoutPreset {
  id: string;
  title: string;
  category: PresetCategory;
  description: string;
  snapshot: ProjectSnapshot;
}

export interface GeneratedCode {
  html: string;
  css: string;
}
