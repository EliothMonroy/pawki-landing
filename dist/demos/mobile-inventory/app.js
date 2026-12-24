import { getLang, t, escapeHtml, icon, initShell, money, number, phoneFrame } from '../shared/ui.js';
import { createInventoryStore, stockStatus, summarize } from '../shared/inventory.js';
import { mobileProducts } from './fixtures.js';

const store = createInventoryStore('pawki-demo-mobile-v1', mobileProducts);
const root = document.querySelector('#demo-app');
const announcement = document.querySelector('#demo-announcement');
const ui = { view: 'overview', query: '', filter: 'all', selectedId: null, adjustment: null, quantity: '1', reason: '', error: '', notice: null };

const productArt = {
  'pocket-arc': '<path d="M19 33h22M30 33V20m-7-7h14l5 11H18z"/><path d="M30 9v4"/>',
  'pocket-loop': '<path d="M17 16h23v15a8 8 0 0 1-8 8h-7a8 8 0 0 1-8-8z"/><path d="M40 19h3a6 6 0 0 1 0 12h-3M20 43h19"/>',
  'pocket-fold': '<rect x="17" y="10" width="27" height="36" rx="4"/><path d="M24 10v36m6-27h8m-8 7h8M14 18h6m-6 10h6m-6 10h6"/>',
  'pocket-wave': '<rect x="10" y="16" width="40" height="28" rx="5"/><path d="M15 34c7-14 13 10 20-4s9-3 10-4M16 21h13"/>',
  'pocket-pebble': '<rect x="17" y="10" width="26" height="38" rx="10"/><circle cx="30" cy="33" r="7"/><circle cx="30" cy="19" r="2"/>',
  'pocket-trail': '<path d="M25 9h10v8l5 6v20a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V23l5-6zM25 14h10M20 29h20m-20 9h20"/>',
  'pocket-dock': '<path d="M20 14v9a10 10 0 0 0 20 0v-9M20 37v7m-4 0h8v7h-8zM16 7h8v7h-8zm20 0h8v7h-8zM30 33v6a5 5 0 0 1-5 5h-1"/>',
  'pocket-orbit': '<rect x="10" y="17" width="40" height="28" rx="7"/><path d="M10 25h40m-10 0v6m-15-14v-3a5 5 0 0 1 10 0v3"/>',
};

const e = escapeHtml;
const name = item => getLang() === 'es' ? item.nameEs : item.nameEn;
const categoryName = category => ({ tech: t('Technology', 'Tecnología'), office: t('Office', 'Oficina'), home: t('Home', 'Hogar'), accessories: t('Accessories', 'Accesorios') }[category] || category);
const statusName = status => ({ healthy: t('In stock', 'Disponible'), low: t('Low stock', 'Stock bajo'), out: t('Out of stock', 'Agotado') }[status]);

function art(item, large = false) {
  return `<span class="product-art art-${e(item.category)}${large ? ' product-art-large' : ''}" aria-hidden="true"><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${productArt[item.id] || productArt['pocket-fold']}</svg></span>`;
}

function badge(item) {
  const status = stockStatus(item);
  return `<span class="badge stock-badge stock-${status}"><span class="status-dot"></span>${e(statusName(status))}</span>`;
}

function productRow(item) {
  return `<button class="product-row" data-item="${e(item.id)}" data-focus-key="item-${e(item.id)}">
    ${art(item)}<span class="product-copy"><strong>${e(name(item))}</strong><span>${e(item.sku)}</span>${badge(item)}</span>
    <span class="product-quantity"><strong>${number(item.quantity)}</strong><span>${t('units', 'uds.')}</span></span><span class="row-chevron">${icon('chevron')}</span>
  </button>`;
}

function appHeader() {
  return `<header class="pocket-header"><span class="pocket-brand"><span class="pocket-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Pocket Stock</span><span class="stockroom-badge">02</span></header>`;
}

function sectionTitle(title, subtitle = '') {
  return `<div class="screen-heading"><p class="pocket-eyebrow">${t('NORTH · STOCKROOM 02', 'NORTE · ALMACÉN 02')}</p><h2 tabindex="-1" id="screen-title">${e(title)}</h2>${subtitle ? `<p class="screen-subtitle">${e(subtitle)}</p>` : ''}</div>`;
}

function renderOverview(state) {
  const summary = summarize(state.items);
  const low = state.items.filter(item => stockStatus(item) !== 'healthy').sort((a, b) => a.quantity - b.quantity);
  return `${sectionTitle(t('A clear view of your stock.', 'Tu inventario, en orden.'))}
    <section class="stock-summary" aria-label="${t('Inventory summary', 'Resumen del inventario')}">
      <div class="summary-topline"><span>${t('ON YOUR SHELVES', 'EN TUS ESTANTES')}</span><span class="summary-symbol">${icon('box')}</span></div>
      <div class="summary-value${summary.units >= 100000 ? ' is-large' : ''}"><strong class="summary-number">${number(summary.units)}</strong><span>${t('total units', 'unidades en total')}</span></div>
      <div class="summary-bottom"><span><strong>${number(summary.products)}</strong> ${t('products', 'productos')}</span><span>${t('One organized space', 'Un espacio en orden')} ${icon('check')}</span></div>
    </section>
    <div class="quick-stats"><div><span class="metric-icon amber">${icon('box')}</span><span><strong>${number(summary.low)}</strong><small>${t('Need attention', 'Por reponer')}</small></span></div><div><span class="metric-icon blue">${icon('grid')}</span><span><strong>${number(summary.products - summary.low)}</strong><small>${t('Well stocked', 'Stock suficiente')}</small></span></div></div>
    <section class="pocket-section"><div class="section-heading"><h3>${t('Restock radar', 'Por reponer')}</h3><button class="text-button" data-show-low>${t('View all', 'Ver todo')} ${icon('arrow')}</button></div>
      ${low.length ? `<div class="product-list">${low.slice(0, 3).map(productRow).join('')}</div>` : `<div class="empty-state compact-empty">${icon('check')}<h4>${t('All stocked up', 'Todo en orden')}</h4><p>${t('Every product is above its reorder point.', 'Todos los productos superan su mínimo.')}</p></div>`}
    </section>
    <button class="inventory-link" data-view="items"><span>${icon('list')}<span><strong>${t('Browse your stockroom', 'Explora tu almacén')}</strong><small>${t('Every item, one quick tap away.', 'Cada producto, a un toque.')}</small></span></span>${icon('arrow')}</button>`;
}

function itemsList(state) {
  const query = ui.query.trim().toLocaleLowerCase();
  const items = state.items.filter(item => {
    const matchesQuery = [item.nameEn, item.nameEs, item.sku].some(value => value.toLocaleLowerCase().includes(query));
    const matchesStatus = ui.filter === 'all' || (ui.filter === 'low' ? stockStatus(item) !== 'healthy' : stockStatus(item) === ui.filter);
    return matchesQuery && matchesStatus;
  });
  return `<div class="items-count" aria-live="polite">${number(items.length)} ${t('products', 'productos')}</div>${items.length ? `<div class="product-list">${items.map(productRow).join('')}</div>` : `<div class="empty-state">${icon('search')}<h3>${t('No matching items', 'Sin coincidencias')}</h3><p>${t('Try another name, SKU, or stock filter.', 'Prueba otro nombre, SKU o filtro de stock.')}</p><button class="btn" data-clear>${t('Clear filters', 'Limpiar filtros')}</button></div>`}`;
}

function renderItems(state) {
  const filters = [['all', t('All items', 'Todos')], ['low', t('Low stock', 'Stock bajo')], ['out', t('Out of stock', 'Agotados')], ['healthy', t('In stock', 'Disponibles')]];
  return `${sectionTitle(t('Your stockroom', 'Tu almacén'), t('Find it. Count it. Keep it moving.', 'Encuentra, cuenta y actualiza.'))}
    <label class="pocket-search" for="item-search">${icon('search')}<input id="item-search" data-focus-key="search" type="search" placeholder="${t('Search name or SKU', 'Buscar nombre o SKU')}" aria-label="${t('Search name or SKU', 'Buscar nombre o SKU')}" value="${e(ui.query)}" autocomplete="off"></label>
    <div class="stock-filters" role="group" aria-label="${t('Filter by stock status', 'Filtrar por stock')}">${filters.map(([value, label]) => `<button data-filter="${value}" data-focus-key="filter-${value}" aria-pressed="${ui.filter === value}" class="filter-pill${ui.filter === value ? ' active' : ''}">${e(label)}</button>`).join('')}</div>
    <section id="items-results" aria-label="${t('Products', 'Productos')}">${itemsList(state)}</section>`;
}

function activityTime(value) {
  return new Intl.DateTimeFormat(getLang() === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(value));
}

function renderActivity(state) {
  return `${sectionTitle(t('A little history', 'Cada movimiento cuenta'), t('Every stock movement, in one place.', 'Todos los cambios de stock, en un lugar.'))}
    ${state.activity.length ? `<div class="activity-list">${state.activity.map(entry => `<article class="activity-entry"><span class="activity-icon ${entry.delta > 0 ? 'received' : 'removed'}">${icon(entry.delta > 0 ? 'plus' : 'minus')}</span><div><div class="activity-topline"><strong>${e(name(entry))}</strong><span class="activity-delta ${entry.delta > 0 ? 'received' : 'removed'}">${entry.delta > 0 ? '+' : '−'}${number(Math.abs(entry.delta))}</span></div><p>${e(entry.reason)}</p><span class="activity-meta">${t(entry.delta > 0 ? 'Received' : 'Removed', entry.delta > 0 ? 'Entrada' : 'Salida')} · ${e(activityTime(entry.at))}</span></div></article>`).join('')}</div>` : `<div class="empty-state activity-empty"><span class="empty-illustration">${icon('activity')}</span><h3>${t('A fresh start', 'Un nuevo comienzo')}</h3><p>${t('Receive or remove stock from an item. Its movement will appear here.', 'Registra una entrada o salida de un producto. El movimiento aparecerá aquí.')}</p><button class="btn btn-primary" data-view="items">${t('Explore items', 'Ver productos')} ${icon('arrow')}</button></div>`}`;
}

function errorMessage(error) {
  return ({ required: t('Complete all required fields.', 'Completa todos los campos obligatorios.'), quantity: t('Enter a whole quantity from 1 to 999,999.', 'Ingresa una cantidad entera de 1 a 999,999.'), insufficient: t('There are not enough units for this removal.', 'No hay suficientes unidades para esta salida.'), reason: t('Add a reason of 1 to 120 characters.', 'Agrega un motivo de 1 a 120 caracteres.'), missing: t('This item is no longer available.', 'Este producto ya no está disponible.'), sku: t('Enter a valid SKU.', 'Ingresa un SKU válido.'), category: t('Choose a valid category.', 'Elige una categoría válida.'), price: t('Enter a valid price.', 'Ingresa un precio válido.'), duplicate: t('This SKU is already in use.', 'Este SKU ya está en uso.') })[error] || t('This change could not be saved. Please try again.', 'No se pudo guardar el cambio. Inténtalo de nuevo.');
}

function adjustmentForm(item) {
  const receiving = ui.adjustment === 'receive';
  const parsed = ui.quantity.trim() === '' ? NaN : Number(ui.quantity);
  const projected = item.quantity + (receiving ? parsed : -parsed);
  return `<section class="adjustment-section"><div class="section-heading"><h3>${receiving ? t('Receive stock', 'Recibir stock') : t('Remove stock', 'Retirar stock')}</h3><button class="text-button" data-cancel-adjustment>${t('Cancel', 'Cancelar')}</button></div>
    <form id="adjust-stock" novalidate><label class="quantity-label" for="stock-quantity">${t('QUANTITY', 'CANTIDAD')}</label><div class="quantity-stepper"><button type="button" data-step="-1" aria-label="${t('Decrease quantity', 'Disminuir cantidad')}">${icon('minus')}</button><input id="stock-quantity" data-focus-key="quantity" name="quantity" type="number" min="1" max="999999" step="1" inputmode="numeric" value="${e(ui.quantity)}" aria-describedby="projected-stock form-error"><button type="button" data-step="1" aria-label="${t('Increase quantity', 'Aumentar cantidad')}">${icon('plus')}</button></div>
    <p id="projected-stock" class="projected-stock">${Number.isSafeInteger(parsed) && parsed > 0 && projected >= 0 && projected <= 999999 ? `${t('Stock after update:', 'Stock después del cambio:')} <strong>${number(projected)} ${t('units', 'unidades')}</strong>` : t('Enter a valid quantity to preview the change.', 'Ingresa una cantidad válida para ver el resultado.')}</p>
    <label class="field reason-field" for="stock-reason"><span>${t('Reason for this movement', 'Motivo del movimiento')}</span><textarea id="stock-reason" data-focus-key="reason" name="reason" rows="2" maxlength="120" placeholder="${receiving ? t('e.g. Weekly delivery', 'p. ej. Entrega semanal') : t('e.g. Order fulfilled', 'p. ej. Pedido enviado')}" aria-describedby="form-error">${e(ui.reason)}</textarea></label>
    <p id="form-error" class="form-error" role="alert">${ui.error ? e(errorMessage(ui.error)) : ''}</p><button class="btn btn-primary save-stock" type="submit">${icon(receiving ? 'plus' : 'minus')}${receiving ? t('Confirm receipt', 'Confirmar entrada') : t('Confirm removal', 'Confirmar salida')}</button></form>
  </section>`;
}

function renderDetail(state) {
  const item = state.items.find(candidate => candidate.id === ui.selectedId);
  if (!item) { ui.selectedId = null; return renderItems(state); }
  return `<button class="back-button" data-back>${icon('back')} ${t('Back to', 'Volver a')} ${ui.view === 'overview' ? t('overview', 'resumen') : t('items', 'productos')}</button>
    <section class="product-detail"><div class="detail-art">${art(item, true)}<span class="detail-sku">${e(item.sku)}</span></div><div class="detail-title"><p class="pocket-eyebrow">${e(categoryName(item.category))}</p><h2 tabindex="-1" id="screen-title">${e(name(item))}</h2>${badge(item)}</div>
      <div class="detail-stock"><div><strong>${number(item.quantity)}</strong><span>${t('units available', 'unidades disponibles')}</span></div><div class="reorder-info"><span>${t('Reorder at', 'Reponer en')}</span><strong>${number(item.threshold)} ${t('units', 'unidades')}</strong></div></div>
      <dl class="detail-meta"><div><dt>${t('Unit price', 'Precio unitario')}</dt><dd>${money(item.price)}</dd></div><div><dt>${t('Stock value', 'Valor en stock')}</dt><dd>${money(item.quantity * item.price)}</dd></div></dl>
    </section>
    ${ui.adjustment ? adjustmentForm(item) : `<div class="stock-actions"><button class="btn btn-primary" data-adjust="receive">${icon('plus')} ${t('Receive', 'Recibir')}</button><button class="btn" data-adjust="remove"${item.quantity === 0 ? ' disabled' : ''}>${icon('minus')} ${t('Remove', 'Retirar')}</button></div>${item.quantity === 0 ? `<p class="stock-help">${t('Receive stock to make this item available again.', 'Registra una entrada para volver a tener existencias.')}</p>` : ''}`}`;
}

function bottomNav() {
  return [['overview', 'grid', t('Overview', 'Resumen')], ['items', 'box', t('Items', 'Productos')], ['activity', 'activity', t('Activity', 'Actividad')]].map(([view, symbol, label]) => `<button class="pocket-nav-item${ui.view === view ? ' active' : ''}" data-view="${view}"${ui.view === view ? ' aria-current="page"' : ''}>${icon(symbol)}<span>${e(label)}</span></button>`).join('');
}

function storageNotice() {
  const status = store.status();
  if (status === 'memory') return `<p class="storage-notice">${t('Browser storage is unavailable. Changes last for this visit only.', 'El almacenamiento no está disponible. Los cambios duran solo esta visita.')}</p>`;
  if (status === 'recovered') return `<p class="storage-notice">${t('Saved data could not be read. The sample stockroom has been restored.', 'No se pudieron leer los datos guardados. Se restauró el inventario de ejemplo.')}</p>`;
  return '';
}

function render({ keepScroll = true, focusHeading = false } = {}) {
  const content = root.querySelector('.phone-content');
  const scroll = keepScroll ? content?.scrollTop || 0 : 0;
  const focused = root.contains(document.activeElement) ? document.activeElement : null;
  const focusKey = focused?.dataset.focusKey;
  const start = focused?.selectionStart;
  const end = focused?.selectionEnd;
  const state = store.getState();
  const screen = ui.selectedId ? renderDetail(state) : ui.view === 'items' ? renderItems(state) : ui.view === 'activity' ? renderActivity(state) : renderOverview(state);
  root.innerHTML = phoneFrame(`${appHeader()}<div class="pocket-screen">${storageNotice()}${ui.notice ? `<div class="stock-notice" role="status">${icon('check')}<span>${e(t(ui.notice.en, ui.notice.es))}</span><button data-dismiss aria-label="${t('Dismiss notification', 'Cerrar notificación')}">${icon('close')}</button></div>` : ''}${screen}<p class="stockroom-footnote">${t('NORTH GOODS · SAMPLE STOCKROOM', 'NORTH GOODS · ALMACÉN DE EJEMPLO')}</p></div>`, bottomNav());
  const nextContent = root.querySelector('.phone-content');
  if (nextContent) nextContent.scrollTop = scroll;
  if (focusHeading) root.querySelector('#screen-title')?.focus({ preventScroll: true });
  else if (focusKey) {
    const next = [...root.querySelectorAll('[data-focus-key]')].find(element => element.dataset.focusKey === focusKey);
    next?.focus({ preventScroll: true });
    if (next && start !== null && start !== undefined && ['text', 'search'].includes(next.type)) next.setSelectionRange(start, end);
    if (next?.tagName === 'TEXTAREA' && start !== null && start !== undefined) next.setSelectionRange(start, end);
  }
}

function changeView(view) {
  ui.view = view;
  ui.selectedId = null;
  ui.adjustment = null;
  ui.error = '';
  ui.notice = null;
  render({ keepScroll: false, focusHeading: true });
}

function publishNotice(en, es) {
  ui.notice = { en, es };
  announcement.textContent = t(en, es);
}

root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.view) { changeView(button.dataset.view); return; }
  if (button.hasAttribute('data-show-low')) { ui.filter = 'low'; ui.query = ''; changeView('items'); return; }
  if (button.dataset.item) {
    ui.selectedId = button.dataset.item;
    ui.adjustment = null;
    ui.notice = null;
    ui.error = '';
    render({ keepScroll: false, focusHeading: true });
    return;
  }
  if (button.hasAttribute('data-back')) { ui.selectedId = null; ui.adjustment = null; ui.error = ''; render({ keepScroll: false, focusHeading: true }); return; }
  if (button.dataset.filter) { ui.filter = button.dataset.filter; render(); return; }
  if (button.hasAttribute('data-clear')) { ui.query = ''; ui.filter = 'all'; render(); root.querySelector('#item-search')?.focus(); return; }
  if (button.dataset.adjust) {
    ui.adjustment = button.dataset.adjust;
    ui.quantity = '1';
    ui.reason = '';
    ui.error = '';
    ui.notice = null;
    render();
    root.querySelector('#stock-quantity')?.focus();
    return;
  }
  if (button.hasAttribute('data-cancel-adjustment')) { ui.adjustment = null; ui.error = ''; render(); root.querySelector('[data-adjust]')?.focus(); return; }
  if (button.dataset.step) {
    const current = ui.quantity.trim() === '' ? NaN : Number(ui.quantity);
    const quantity = Number.isSafeInteger(current) && current > 0 ? current : 0;
    ui.quantity = String(Math.min(999999, Math.max(1, quantity + Number(button.dataset.step))));
    ui.error = '';
    render();
    root.querySelector('#stock-quantity')?.focus({ preventScroll: true });
    return;
  }
  if (button.hasAttribute('data-dismiss')) { ui.notice = null; render({ focusHeading: true }); }
});

root.addEventListener('input', event => {
  if (event.target.id === 'item-search') {
    ui.query = event.target.value;
    root.querySelector('#items-results').innerHTML = itemsList(store.getState());
  }
  if (event.target.id === 'stock-reason') ui.reason = event.target.value;
  if (event.target.id === 'stock-quantity') {
    ui.quantity = event.target.value;
    const item = store.getState().items.find(candidate => candidate.id === ui.selectedId);
    const parsed = ui.quantity.trim() === '' ? NaN : Number(ui.quantity);
    const projected = item.quantity + (ui.adjustment === 'receive' ? parsed : -parsed);
    root.querySelector('#projected-stock').textContent = Number.isSafeInteger(parsed) && parsed > 0 && projected >= 0 && projected <= 999999
      ? `${t('Stock after update:', 'Stock después del cambio:')} ${number(projected)} ${t('units', 'unidades')}`
      : t('Enter a valid quantity to preview the change.', 'Ingresa una cantidad válida para ver el resultado.');
  }
});

root.addEventListener('submit', event => {
  if (event.target.id !== 'adjust-stock') return;
  event.preventDefault();
  const raw = ui.quantity.trim();
  const quantity = raw === '' ? NaN : Number(raw);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 999999) {
    ui.error = 'quantity'; render(); root.querySelector('#stock-quantity')?.focus(); return;
  }
  if (!ui.reason.trim()) { ui.error = 'reason'; render(); root.querySelector('#stock-reason')?.focus(); return; }
  const receiving = ui.adjustment === 'receive';
  const result = store.adjustStock(ui.selectedId, receiving ? quantity : -quantity, ui.reason.trim());
  if (!result.ok) { ui.error = result.error; render(); root.querySelector('#stock-quantity')?.focus(); return; }
  ui.adjustment = null;
  ui.error = '';
  publishNotice(receiving ? `${quantity} ${quantity === 1 ? 'unit' : 'units'} received. Stock updated.` : `${quantity} ${quantity === 1 ? 'unit' : 'units'} removed. Stock updated.`, receiving ? `${quantity} ${quantity === 1 ? 'unidad recibida' : 'unidades recibidas'}. Stock actualizado.` : `${quantity} ${quantity === 1 ? 'unidad retirada' : 'unidades retiradas'}. Stock actualizado.`);
  render({ keepScroll: false, focusHeading: true });
});

initShell({
  title: { en: 'Mobile inventory', es: 'Inventario móvil' },
  subtitle: { en: 'A small stockroom, always within reach.', es: 'Tu almacén, siempre a la mano.' },
  onLanguageChange: () => render(),
  onReset: () => {
    ui.selectedId = null;
    ui.adjustment = null;
    ui.error = '';
    ui.query = '';
    ui.filter = 'all';
    store.reset();
    publishNotice('Sample stockroom restored.', 'Inventario de ejemplo restaurado.');
    render({ keepScroll: false });
  },
});
store.subscribe(() => render());
render();
