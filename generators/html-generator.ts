import type { ProjectSnapshot } from '@/types';
import { sanitizeClassName } from './css-generator';

export function generateHTML(snapshot: ProjectSnapshot): string {
  const renderNode = (nodeId: string, depth: number): string => {
    const node = snapshot.nodes[nodeId];
    if (!node || node.hidden) return '';

    const indent = '  '.repeat(depth);
    const className = sanitizeClassName(node);
    const hasChildren = node.children.length > 0;

    if (!hasChildren) {
      const content = node.textContent ? node.textContent : '';
      return `${indent}<${node.tag} class="${className}">${content}</${node.tag}>`;
    }

    const childrenHtml = node.children
      .map((childId) => renderNode(childId, depth + 1))
      .filter(Boolean)
      .join('\n');

    return `${indent}<${node.tag} class="${className}">\n${childrenHtml}\n${indent}</${node.tag}>`;
  };

  return renderNode(snapshot.rootId, 0);
}
