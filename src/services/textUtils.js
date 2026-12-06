// src/services/textUtils.js
// Turns Atlassian content into plain text.
//  - Jira descriptions come as ADF (JSON)      -> adfToText()
//  - Confluence page bodies come as storage    -> storageToText()
//    format (HTML-like)
// Everything later (decision extraction, conflict checks) depends on
// clean plain text, so this file matters.

const BLOCK_TYPES = new Set([
  'paragraph',
  'heading',
  'bulletList',
  'orderedList',
  'listItem',
  'codeBlock',
  'blockquote',
  'panel',
  'table',
  'tableRow',
  'rule',
]);

/** ADF (JSON object) -> plain text. Safe for null/undefined. */
export function adfToText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;

  let out = '';

  if (node.type === 'text') {
    out += node.text || '';
  } else if (node.type === 'hardBreak') {
    out += '\n';
  } else if (node.type === 'mention') {
    out += node.attrs?.text || '';
  } else if (node.type === 'inlineCard') {
    out += node.attrs?.url || '';
  } else if (Array.isArray(node.content)) {
    for (const child of node.content) {
      out += adfToText(child);
      // separate table cells so words do not stick together
      if (child.type === 'tableCell' || child.type === 'tableHeader') out += ' ';
    }
  }

  if (BLOCK_TYPES.has(node.type)) out += '\n';
  return out;
}

const NAMED_ENTITIES = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  rsquo: "'",
  lsquo: "'",
  ldquo: '"',
  rdquo: '"',
  mdash: '-',
  ndash: '-',
  hellip: '...',
  eacute: 'e',
  ocirc: 'o',
  acirc: 'a',
  Aring: 'A',
};

function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, name) => NAMED_ENTITIES[name] ?? m);
}

/** Confluence storage format (HTML-like string) -> plain text. */
export function storageToText(html) {
  if (!html || typeof html !== 'string') return '';
  const text = html
    .replace(/<ac:adf-extension>[\s\S]*?<\/ac:adf-extension>/gi, '')
    .replace(/<ac:parameter[^>]*>[\s\S]*?<\/ac:parameter>/gi, '')
    .replace(/<ac:adf-parameter[^>]*>[\s\S]*?<\/ac:adf-parameter>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h[1-6]|ul|ol|table|blockquote)>/gi, '\n')
    .replace(/<\/(td|th)>/gi, ' ')
    .replace(/<[^>]+>/g, '') // remove every remaining tag
  return cleanText(decodeEntities(text));
}

/** Tidy plain text: trim lines, collapse blank lines. */
export function cleanText(text) {
  if (!text) return '';
  return String(text)
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== ''))
    .join('\n')
    .trim();
}

/** Short preview of long text (used later by the Evidence Viewer). */
export function excerpt(text, max = 300) {
  const clean = cleanText(text);
  return clean.length <= max ? clean : clean.slice(0, max).trimEnd() + '...';
}