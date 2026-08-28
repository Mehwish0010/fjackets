import { PortableTextBlock } from '@portabletext/types';

export function toPlainText(blocks?: PortableTextBlock | PortableTextBlock[]): string {
  if (!blocks || (Array.isArray(blocks) && blocks.length === 0)) {
    return '';
  }

  const blockArray = Array.isArray(blocks) ? blocks : [blocks]; // Ensure it's an array

  return blockArray
    .map((block) => {
      if (block._type !== 'block' || !block.children) {
        return '';
      }
      return block.children.map((span) => span.text).join('');
    })
    .join('\n\n');
}
