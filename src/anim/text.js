/** Word-mask splitter: layout-safe reveal units for GSAP. */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.wi')];
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        const parts = child.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const w = document.createElement('span');
            w.className = 'w';
            const wi = document.createElement('span');
            wi.className = 'wi';
            wi.textContent = part;
            w.appendChild(wi);
            frag.appendChild(w);
          }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.classList.contains('w')) {
        walk(child);
      }
    });
  };
  walk(el);
  el.dataset.split = '1';
  return [...el.querySelectorAll('.wi')];
}

/** .split-lines children: wrap each line's content in an <i> mask target. */
export function splitLines(el) {
  if (el.dataset.split) return [...el.querySelectorAll(':scope > span > i')];
  [...el.children].forEach((line) => {
    const i = document.createElement('i');
    while (line.firstChild) i.appendChild(line.firstChild);
    line.appendChild(i);
  });
  el.dataset.split = '1';
  return [...el.querySelectorAll(':scope > span > i')];
}
