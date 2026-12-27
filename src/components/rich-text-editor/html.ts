const tags = new Set([
  'p', 'br', 'div', 'h1', 'h2', 'h3', 'strong', 'em', 'b', 'i', 'u', 's', 'strike',
  'ol', 'ul', 'li', 'blockquote', 'a', 'code', 'pre', 'sub', 'sup',
]);
const removeTree = new Set(['script', 'style', 'template', 'noscript', 'iframe', 'object', 'svg', 'math']);

export function safeLink(address: string) {
  try {
    const url = new URL(address, 'https://escola.invalid');
    return Boolean(address.trim()) && ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol);
  } catch {
    return false;
  }
}

// A leitura em template é inerte. Recriamos só os nós e atributos do editor.
export function cleanHtml(doc: Document, html: string) {
  const template = doc.createElement('template');
  template.innerHTML = html;
  const output = doc.createElement('div');

  function copy(node: Node, parent: HTMLElement) {
    if (node.nodeType === Node.TEXT_NODE) {
      parent.append(node.textContent ?? '');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const element = node as Element;
    const tag = element.localName.toLowerCase();
    if (removeTree.has(tag)) return;
    const href = element.getAttribute('href')?.trim();
    let target = parent;
    if (tags.has(tag) && (tag !== 'a' || (href && safeLink(href)))) {
      target = doc.createElement(tag);
      if (tag === 'a' && href) target.setAttribute('href', href);
      parent.append(target);
    }
    for (const child of node.childNodes) copy(child, target);
  }

  for (const node of template.content.childNodes) copy(node, output);
  return output.innerHTML;
}

export function selectedRange(editor: HTMLElement) {
  const selection = editor.ownerDocument.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  return editor.contains(range.commonAncestorContainer) ? range : null;
}

export function restoreRange(editor: HTMLElement, saved: Range | null) {
  const doc = editor.ownerDocument;
  editor.focus({ preventScroll: true });
  if (!saved || !editor.contains(saved.commonAncestorContainer)) return;
  const selection = doc.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(saved);
}

export function linkAt(range: Range) {
  const node = range.startContainer;
  return (node.nodeType === Node.ELEMENT_NODE ? node as Element : node.parentElement)?.closest('a');
}

export function insertLink(editor: HTMLElement, range: Range | null, href: string) {
  const doc = editor.ownerDocument;
  restoreRange(editor, range);
  if (range?.collapsed) {
    const link = linkAt(range);
    if (link) range.selectNodeContents(link);
  }
  if (!href) {
    doc.execCommand('unlink');
  } else if (safeLink(href)) {
    if (doc.getSelection()?.isCollapsed) {
      const anchor = doc.createElement('a');
      anchor.setAttribute('href', href);
      anchor.textContent = href;
      doc.execCommand('insertHTML', false, anchor.outerHTML);
    } else {
      doc.execCommand('createLink', false, href);
    }
  }
}
