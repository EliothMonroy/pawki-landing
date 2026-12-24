const stroke = (paths, size = 24, width = 1.5) => `<svg viewBox="0 0 ${size} ${size}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
export const arrow = stroke('<path d="M5 12h14M13 6l6 6-6 6"/>', 24, 1.6);
export const diagonal = stroke('<path d="M6 18 18 6M6 6h12v12"/>');
export const monitor = stroke('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>');
export const mobile = stroke('<rect x="7" y="3" width="14" height="24" rx="3"/><path d="M12 23h4M12 7h4"/>', 32);
export const web = stroke('<rect x="2" y="5" width="26" height="20" rx="3"/><path d="M2 11h26M7 8h1M11 8h1M11 16l-3 3 3 3M19 16l3 3-3 3"/>', 32);
export const automation = stroke('<path d="m17 2-12 16h9l-1 10 12-16h-9l1-10Z"/>', 32);
export const logo = '<svg class="brand-mark" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M6 32V6h14a10 10 0 0 1 0 20h-6v6H6Zm8-14h6a2 2 0 0 0 0-4h-6v4Z" fill="currentColor"/><path d="M27 28h6v6h-6z" fill="currentColor"/></svg>';
