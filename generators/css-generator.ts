import type { ElementNode, ElementStyles, ProjectSnapshot } from '@/types';

const CSS_PROPERTY_MAP: Array<[keyof ElementStyles, string]> = [
  ['display', 'display'],
  ['width', 'width'],
  ['height', 'height'],
  ['minWidth', 'min-width'],
  ['maxWidth', 'max-width'],
  ['minHeight', 'min-height'],
  ['maxHeight', 'max-height'],
  ['padding', 'padding'],
  ['margin', 'margin'],
  ['flexDirection', 'flex-direction'],
  ['justifyContent', 'justify-content'],
  ['alignItems', 'align-items'],
  ['alignContent', 'align-content'],
  ['flexWrap', 'flex-wrap'],
  ['flexGrow', 'flex-grow'],
  ['flexShrink', 'flex-shrink'],
  ['flexBasis', 'flex-basis'],
  ['alignSelf', 'align-self'],
  ['order', 'order'],
  ['gridTemplateColumns', 'grid-template-columns'],
  ['gridTemplateRows', 'grid-template-rows'],
  ['gridAutoFlow', 'grid-auto-flow'],
  ['justifyItems', 'justify-items'],
  ['gridColumn', 'grid-column'],
  ['gridRow', 'grid-row'],
  ['justifySelf', 'justify-self'],
  ['gap', 'gap'],
  ['rowGap', 'row-gap'],
  ['columnGap', 'column-gap'],
  ['backgroundColor', 'background-color'],
  ['color', 'color'],
  ['borderRadius', 'border-radius'],
  ['border', 'border'],
  ['boxShadow', 'box-shadow'],
  ['opacity', 'opacity'],
  ['perspective', 'perspective'],
  ['transformStyle', 'transform-style'],
];

export function sanitizeClassName(node: ElementNode): string {
  const slug = node.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return slug ? `${slug}-${node.id.slice(-4)}` : `el-${node.id.slice(-4)}`;
}

function buildTransformString(styles: Partial<ElementStyles>): string | null {
  const parts: string[] = [];
  if (styles.rotateX && styles.rotateX !== '0deg') {
    parts.push(`rotateX(${styles.rotateX})`);
  }
  if (styles.rotateY && styles.rotateY !== '0deg') {
    parts.push(`rotateY(${styles.rotateY})`);
  }
  if (styles.rotateZ && styles.rotateZ !== '0deg') {
    parts.push(`rotateZ(${styles.rotateZ})`);
  }
  if (styles.translateZ && styles.translateZ !== '0px') {
    parts.push(`translateZ(${styles.translateZ})`);
  }
  return parts.length > 0 ? parts.join(' ') : null;
}

function formatRuleBlock(
  selector: string,
  styles: Partial<ElementStyles>,
  indent = ''
): string | null {
  const declarations: string[] = [];

  for (const [key, cssProp] of CSS_PROPERTY_MAP) {
    const val = styles[key];
    if (val !== undefined && val !== '') {
      declarations.push(`${indent}  ${cssProp}: ${val};`);
    }
  }

  const transformVal = buildTransformString(styles);
  if (transformVal) {
    declarations.push(`${indent}  transform: ${transformVal};`);
  }

  if (declarations.length === 0) return null;

  return `${indent}.${selector} {\n${declarations.join('\n')}\n${indent}}`;
}

export function generateCSS(snapshot: ProjectSnapshot): string {
  const baseRules: string[] = [];
  const tabletRules: string[] = [];
  const mobileRules: string[] = [];

  const traverse = (nodeId: string) => {
    const node = snapshot.nodes[nodeId];
    if (!node || node.hidden) return;

    const selector = sanitizeClassName(node);

    const baseBlock = formatRuleBlock(selector, node.styles.base);
    if (baseBlock) baseRules.push(baseBlock);

    if (node.styles.tablet) {
      const tabletBlock = formatRuleBlock(selector, node.styles.tablet, '  ');
      if (tabletBlock) tabletRules.push(tabletBlock);
    }

    if (node.styles.mobile) {
      const mobileBlock = formatRuleBlock(selector, node.styles.mobile, '  ');
      if (mobileBlock) mobileRules.push(mobileBlock);
    }

    node.children.forEach(traverse);
  };

  traverse(snapshot.rootId);

  const sections: string[] = [baseRules.join('\n\n')];

  if (tabletRules.length > 0) {
    sections.push(
      `@media (max-width: 1024px) {\n${tabletRules.join('\n\n')}\n}`
    );
  }

  if (mobileRules.length > 0) {
    sections.push(
      `@media (max-width: 640px) {\n${mobileRules.join('\n\n')}\n}`
    );
  }

  return sections.filter(Boolean).join('\n\n');
}
