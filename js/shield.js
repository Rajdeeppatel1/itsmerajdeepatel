// Lightweight client-side deterrence against casual scraping & inspection.
// Note: True security lives server-side (api/chat.js, CSP, disabled source maps).

export function initClientShield() {
  const isEditable = (target) => {
    if (!target || !(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  };

  document.addEventListener('contextmenu', (event) => {
    if (!isEditable(event.target)) {
      event.preventDefault();
    }
  });

  document.addEventListener('dragstart', (event) => {
    if (event.target instanceof HTMLElement && event.target.tagName === 'IMG') {
      event.preventDefault();
    }
  });

  document.addEventListener('keydown', (event) => {
    const key = String(event.key || '').toUpperCase();
    const ctrlOrCmd = event.ctrlKey || event.metaKey;

    const isDevToolsKey =
      key === 'F12' ||
      (ctrlOrCmd && event.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
      (event.metaKey && event.altKey && (key === 'I' || key === 'J' || key === 'C'));

    const isSourceOrSave =
      ctrlOrCmd && !event.shiftKey && (key === 'U' || key === 'S');

    if (isDevToolsKey || (isSourceOrSave && !isEditable(event.target))) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}
