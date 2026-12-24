import { escapeHtml as esc, getLang, icon, initShell, money, number, t } from '../shared/ui.js';
import { createInventoryStore, stockStatus, summarize } from '../shared/inventory.js';
import { products } from './fixtures.js';

const store = createInventoryStore('pawki-demo-desktop-v1', products);
const state = { view: 'inventory', search: '', category: 'all', status: 'all' };
const categories = ['tech', 'office', 'home', 'accessories'];
const app = document.querySelector('#demo-app');
app.innerHTML = '<div id="inventory-workspace"></div><dialog id="inventory-dialog" aria-labelledby="dialog-title"></dialog>';
const workspace = document.querySelector('#inventory-workspace');
const dialog = document.querySelector('#inventory-dialog');
let modal = null;
let previousFocus = null;
let previousAction = null;

const nameOf = (item) => getLang() === 'es' ? item.nameEs : item.nameEn;
const categoryName = (category) => ({ tech: t('Technology', 'Tecnología'), office: t('Office', 'Oficina'), home: t('Home', 'Hogar'), accessories: t('Accessories', 'Accesorios') }[category] || category);
const statusName = (status) => ({ healthy: t('In stock', 'Disponible'), low: t('Low stock', 'Pocas unidades'), out: t('Out of stock', 'Agotado') }[status]);
const selected = (actual, expected) => actual === expected ? ' selected' : '';
const categoryIcon = (category) => icon({ tech: 'monitor', office: 'edit', home: 'grid', accessories: 'box' }[category] || 'box');
const announce = (message) => { document.querySelector('#demo-announcement').textContent = message; };

function errorMessage(code) {
  return ({
    required: t('Complete both product names and the SKU.', 'Completa los dos nombres del producto y el SKU.'),
    sku: t('Use 2–32 characters for the SKU: letters, numbers, dots, hyphens, or underscores. Start with a letter or number.', 'Usa de 2 a 32 caracteres para el SKU: letras, números, puntos, guiones o guiones bajos. Comienza con una letra o número.'),
    category: t('Choose a product category.', 'Elige una categoría.'),
    quantity: t('Quantities must be whole numbers between 0 and 999,999.', 'Las cantidades deben ser números enteros entre 0 y 999,999.'),
    price: t('Enter a price between 0 and 1,000,000 USD.', 'Ingresa un precio entre 0 y 1,000,000 USD.'),
    duplicate: t('This SKU is already in use. Enter a unique SKU.', 'Este SKU ya está en uso. Ingresa un SKU diferente.'),
    missing: t('This product is no longer available.', 'Este producto ya no está disponible.'),
    insufficient: t('There is not enough stock for this adjustment.', 'No hay suficientes existencias para este ajuste.'),
    reason: t('Add a short reason for this stock adjustment.', 'Agrega un motivo breve para este ajuste.'),
    adjustment: t('Enter a whole number of units greater than zero.', 'Ingresa un número entero de unidades mayor que cero.'),
  }[code] || t('Review the details and try again.', 'Revisa los datos e inténtalo de nuevo.'));
}

function stockBadge(item) {
  const status = stockStatus(item);
  return `<span class="inventory-badge ${status}"><span></span>${statusName(status)}</span>`;
}

function storageNotice() {
  const status = store.status();
  if (status === 'saved') return '';
  return `<p class="storage-notice" role="status">${icon('monitor')}${status === 'memory'
    ? t('Browser storage is unavailable. Changes will last for this visit only.', 'El almacenamiento del navegador no está disponible. Los cambios durarán solo esta visita.')
    : t('Saved data could not be read. The sample inventory has been restored.', 'No se pudieron leer los datos guardados. Se restauró el inventario de muestra.')}</p>`;
}

function summaryCards(items) {
  const totals = summarize(items);
  const cards = [
    { label: t('Total products', 'Total de productos'), value: number(totals.products), detail: t('Across all categories', 'En todas las categorías'), icon: 'box' },
    { label: t('Units on hand', 'Unidades disponibles'), value: number(totals.units), detail: t('Ready in the warehouse', 'Listas en el almacén'), icon: 'grid' },
    { label: t('Needs attention', 'Requieren atención'), value: number(totals.low), detail: t('At or below reorder level', 'En el mínimo de reposición o menos'), icon: 'activity', alert: true },
    { label: t('Inventory value', 'Valor del inventario'), value: money(totals.value), detail: t('Sample retail value · USD', 'Valor de venta de muestra · USD'), icon: 'list' },
  ];
  return `<div class="summary-grid">${cards.map((card) => `<article class="summary-card${card.alert ? ' attention-card' : ''}"><div class="summary-label"><span>${card.label}</span>${icon(card.icon)}</div><strong>${card.value}</strong><small>${card.detail}</small></article>`).join('')}</div>`;
}

function matchingItems(items) {
  const search = state.search.trim().toLocaleLowerCase();
  return items.filter((item) => (state.category === 'all' || item.category === state.category)
    && (state.status === 'all' || stockStatus(item) === state.status)
    && (!search || `${item.nameEn} ${item.nameEs} ${item.sku}`.toLocaleLowerCase().includes(search)));
}

function productRows(items) {
  return items.map((item) => `<tr>
    <td><div class="product-cell"><span class="product-icon ${esc(item.category)}">${categoryIcon(item.category)}</span><div><strong>${esc(nameOf(item))}</strong><span>${esc(item.sku)}</span></div></div></td>
    <td class="category-cell">${esc(categoryName(item.category))}</td>
    <td class="numeric quantity-cell"><strong>${number(item.quantity)}</strong><span>${t('Min.', 'Mín.')} ${number(item.threshold)}</span></td>
    <td>${stockBadge(item)}</td>
    <td class="numeric">${money(item.price)}</td>
    <td class="numeric value-cell">${money(item.quantity * item.price)}</td>
    <td><div class="row-actions"><button type="button" class="row-icon" data-action="edit" data-id="${esc(item.id)}" title="${esc(t('Edit', 'Editar'))}" aria-label="${esc(`${t('Edit', 'Editar')} ${nameOf(item)}`)}">${icon('edit')}</button><button type="button" class="stock-button" data-action="stock" data-id="${esc(item.id)}">${icon('plus')}<span>${t('Stock', 'Existencias')}</span></button></div></td>
  </tr>`).join('');
}

function tableMarkup(items, total) {
  if (!items.length) return `<div class="inventory-empty">${icon('search')}<h3>${t('No matching products', 'No hay productos coincidentes')}</h3><p>${t('Try another search or clear your filters.', 'Prueba otra búsqueda o borra los filtros.')}</p><button type="button" class="btn" data-action="clear">${t('Clear filters', 'Borrar filtros')}</button></div>`;
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${t('Inventory products, scroll for more columns', 'Productos del inventario, desplázate para ver más columnas')}"><table class="inventory-table"><thead><tr><th scope="col">${t('Product', 'Producto')}</th><th scope="col">${t('Category', 'Categoría')}</th><th scope="col" class="numeric">${t('Quantity', 'Cantidad')}</th><th scope="col">${t('Status', 'Estado')}</th><th scope="col" class="numeric">${t('Unit price', 'Precio unitario')}</th><th scope="col" class="numeric value-cell">${t('Total value', 'Valor total')}</th><th scope="col"><span class="sr-only">${t('Actions', 'Acciones')}</span></th></tr></thead><tbody>${productRows(items)}</tbody></table></div><div class="table-footer"><span>${t('Showing', 'Mostrando')} <strong>${number(items.length)}</strong> ${t('of', 'de')} ${number(total)} ${t('products', 'productos')}</span><span>${icon('check')}${t('All changes saved in this browser', 'Cambios guardados en este navegador')}</span></div>`;
}

function inventoryContent(items) {
  return `${summaryCards(items)}<section class="inventory-panel" aria-labelledby="products-title"><div class="panel-heading"><div><h2 id="products-title">${t('All products', 'Todos los productos')} <span class="count-pill">${number(items.length)}</span></h2><p>${t('A clear view of everything on your shelves.', 'Una vista clara de todos tus productos.')}</p></div><span class="warehouse-label">${icon('pin')}${t('Main warehouse', 'Almacén principal')}</span></div><div class="inventory-filters"><label class="search-field">${icon('search')}<input id="product-search" type="search" value="${esc(state.search)}" placeholder="${t('Search product or SKU…', 'Buscar producto o SKU…')}" aria-label="${t('Search products', 'Buscar productos')}"></label><label class="select-field"><span class="sr-only">${t('Category', 'Categoría')}</span><select id="category-filter"><option value="all">${t('All categories', 'Todas las categorías')}</option>${categories.map((category) => `<option value="${category}"${selected(state.category, category)}>${categoryName(category)}</option>`).join('')}</select></label><label class="select-field"><span class="sr-only">${t('Stock status', 'Estado de existencias')}</span><select id="status-filter"><option value="all">${t('All stock levels', 'Todos los niveles')}</option>${['healthy', 'low', 'out'].map((status) => `<option value="${status}"${selected(state.status, status)}>${statusName(status)}</option>`).join('')}</select></label></div><div id="table-results">${tableMarkup(matchingItems(items), items.length)}</div></section>`;
}

function activityContent(activity) {
  return `<section class="inventory-panel activity-panel" aria-labelledby="activity-title"><div class="panel-heading"><div><h2 id="activity-title">${t('Stock activity', 'Actividad de existencias')} <span class="count-pill">${number(activity.length)}</span></h2><p>${t('A record of the changes made in this workspace.', 'Un registro de los cambios en este espacio de trabajo.')}</p></div><span class="warehouse-label">${icon('activity')}${t('Most recent first', 'Más recientes primero')}</span></div>${activity.length ? `<ol class="activity-list">${activity.map((entry) => `<li><span class="activity-symbol ${entry.delta < 0 ? 'removed' : 'received'}">${icon(entry.delta < 0 ? 'minus' : entry.delta > 0 ? 'plus' : 'edit')}</span><div class="activity-description"><strong>${esc(nameOf(entry))}</strong><p>${esc(entry.reason)}</p><span>${esc(entry.sku)} <span aria-hidden="true">·</span> <time datetime="${esc(new Date(entry.at).toISOString())}">${esc(new Intl.DateTimeFormat(getLang() === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(entry.at)))}</time></span></div><span class="activity-delta ${entry.delta < 0 ? 'negative' : 'positive'}">${entry.delta > 0 ? '+' : ''}${number(entry.delta)}<small>${t('units', 'unidades')}</small></span></li>`).join('')}</ol>` : `<div class="inventory-empty">${icon('activity')}<h3>${t('Your activity starts here', 'Tu actividad comienza aquí')}</h3><p>${t('Receive or remove stock to see a record of each adjustment.', 'Recibe o retira existencias para registrar cada ajuste.')}</p><button type="button" class="btn" data-view="inventory">${t('Go to inventory', 'Ir al inventario')}</button></div>`}</section>`;
}

function render() {
  const { items, activity } = store.getState();
  workspace.innerHTML = `<div class="inventory-app"><aside class="inventory-sidebar"><div class="workspace-brand"><span>${icon('box')}</span><div>Stockwell<small>${t('RETAIL OPERATIONS', 'OPERACIONES COMERCIALES')}</small></div></div><div class="sidebar-section-label">${t('WORKSPACE', 'ESPACIO DE TRABAJO')}</div><nav class="workspace-nav" aria-label="${t('Workspace', 'Espacio de trabajo')}"><button type="button" data-view="inventory" class="${state.view === 'inventory' ? 'active' : ''}"${state.view === 'inventory' ? ' aria-current="page"' : ''}>${icon('grid')}<span>${t('Inventory', 'Inventario')}</span><span class="nav-count">${number(items.length)}</span></button><button type="button" data-view="activity" class="${state.view === 'activity' ? 'active' : ''}"${state.view === 'activity' ? ' aria-current="page"' : ''}>${icon('activity')}<span>${t('Activity', 'Actividad')}</span>${activity.length ? '<span class="activity-dot"></span>' : ''}</button></nav><div class="sidebar-footer"><div class="workspace-avatar">SW</div><div><strong>${t('Sample workspace', 'Espacio de muestra')}</strong><span>${t('Retail & home goods', 'Comercio y hogar')}</span></div></div></aside><div class="workspace-main"><header class="workspace-topbar"><div class="workspace-breadcrumb">${t('Workspace', 'Espacio de trabajo')}${icon('chevron')}<strong>${state.view === 'inventory' ? t('Inventory', 'Inventario') : t('Activity', 'Actividad')}</strong></div><span class="local-indicator"><span></span>${t('Local workspace', 'Espacio local')}</span></header><div class="workspace-body"><div class="workspace-title"><div><span class="workspace-eyebrow">STOCKWELL / ${t('MAIN WAREHOUSE', 'ALMACÉN PRINCIPAL')}</span><h2>${state.view === 'inventory' ? t('Inventory overview', 'Resumen del inventario') : t('Recent activity', 'Actividad reciente')}</h2><p>${state.view === 'inventory' ? t('Keep your stock organized. Keep business moving.', 'Organiza tus existencias. Mantén tu negocio en marcha.') : t('Every stock movement, in one place.', 'Cada movimiento de existencias, en un solo lugar.')}</p></div><button type="button" class="btn btn-primary add-product-button" data-action="add">${icon('plus')}${t('Add product', 'Agregar producto')}</button></div>${storageNotice()}${state.view === 'inventory' ? inventoryContent(items) : activityContent(activity)}<footer class="workspace-caption"><span>${t('Fictional products. Real workflows.', 'Productos ficticios. Procesos reales.')}</span><span>Stockwell ${t('by', 'por')} <strong>Pawki</strong></span></footer></div></div></div>`;
  // The footer must accurately reflect the storage fallback as well as the main notice.
  if (store.status() === 'memory') workspace.querySelector('.table-footer > span:last-child')?.replaceChildren(document.createTextNode(t('Changes saved for this visit', 'Cambios guardados durante esta visita')));
}

function renderTable() {
  const { items } = store.getState();
  const table = workspace.querySelector('#table-results');
  if (table) table.innerHTML = tableMarkup(matchingItems(items), items.length);
  if (store.status() === 'memory') workspace.querySelector('.table-footer > span:last-child')?.replaceChildren(document.createTextNode(t('Changes saved for this visit', 'Cambios guardados durante esta visita')));
}

function field(label, name, value = '', options = {}) {
  return `<label class="field${options.wide ? ' field-wide' : ''}"><span>${label}</span><input name="${name}" value="${esc(value)}" ${options.type ? `type="${options.type}"` : 'type="text"'} ${options.attributes || ''} required>${options.help ? `<small>${options.help}</small>` : ''}</label>`;
}

function renderDialog(draft) {
  const item = modal.id ? store.getState().items.find((product) => product.id === modal.id) : null;
  if (modal.id && !item) return closeDialog();
  const stock = modal.type === 'stock';
  const values = draft || item || { nameEn: '', nameEs: '', sku: '', category: 'tech', quantity: 0, threshold: 5, price: '' };
  const title = stock ? t('Adjust stock', 'Ajustar existencias') : modal.type === 'edit' ? t('Edit product', 'Editar producto') : t('Add a product', 'Agregar un producto');
  dialog.innerHTML = `<form id="inventory-form" novalidate><div class="dialog-heading"><div><span class="workspace-eyebrow">${stock ? esc(item.sku) : t('PRODUCT DETAILS', 'DATOS DEL PRODUCTO')}</span><h2 id="dialog-title">${title}</h2></div><button type="button" class="dialog-close" data-action="close" aria-label="${t('Close dialog', 'Cerrar diálogo')}">${icon('close')}</button></div>${stock ? `<div class="adjust-product"><span class="product-icon ${esc(item.category)}">${categoryIcon(item.category)}</span><div><strong>${esc(nameOf(item))}</strong><span>${number(item.quantity)} ${t('units available', 'unidades disponibles')}</span></div>${stockBadge(item)}</div><fieldset class="stock-mode"><legend class="sr-only">${t('Adjustment type', 'Tipo de ajuste')}</legend><label><input type="radio" name="mode" value="receive"${!draft || draft.mode !== 'remove' ? ' checked' : ''}><span>${icon('plus')}${t('Receive stock', 'Recibir existencias')}</span></label><label><input type="radio" name="mode" value="remove"${draft?.mode === 'remove' ? ' checked' : ''}><span>${icon('minus')}${t('Remove stock', 'Retirar existencias')}</span></label></fieldset><div class="form-grid">${field(t('Number of units', 'Número de unidades'), 'amount', draft?.amount ?? '1', { type: 'number', wide: true, attributes: 'min="1" max="999999" step="1" inputmode="numeric"' })}<label class="field field-wide"><span>${t('Reason', 'Motivo')}</span><textarea name="reason" rows="3" maxlength="120" placeholder="${t('e.g. Supplier delivery', 'Ej. Entrega del proveedor')}" required>${esc(draft?.reason || '')}</textarea></label></div><p class="adjust-preview" id="adjust-preview" aria-live="polite"></p>` : `<p class="dialog-intro">${t('Names in both languages keep your workspace consistent.', 'Los nombres en ambos idiomas mantienen la coherencia del espacio.')}</p><div class="form-grid">${field(t('Product name · English', 'Nombre del producto · Inglés'), 'nameEn', values.nameEn, { wide: true, attributes: 'maxlength="80" autocomplete="off"' })}${field(t('Product name · Spanish', 'Nombre del producto · Español'), 'nameEs', values.nameEs, { wide: true, attributes: 'maxlength="80" autocomplete="off"' })}${field('SKU', 'sku', values.sku, { attributes: 'maxlength="32" autocomplete="off" spellcheck="false"' })}<label class="field"><span>${t('Category', 'Categoría')}</span><select name="category" required>${categories.map((category) => `<option value="${category}"${selected(values.category, category)}>${categoryName(category)}</option>`).join('')}</select></label>${field(t('Unit price · USD', 'Precio unitario · USD'), 'price', values.price, { type: 'number', attributes: 'min="0" max="1000000" step="0.01" inputmode="decimal"' })}${field(t('Reorder level', 'Mínimo de reposición'), 'threshold', values.threshold, { type: 'number', attributes: 'min="0" max="999999" step="1" inputmode="numeric"' })}${modal.type === 'add' ? field(t('Opening quantity', 'Cantidad inicial'), 'quantity', values.quantity, { type: 'number', wide: true, attributes: 'min="0" max="999999" step="1" inputmode="numeric"' }) : ''}</div>`}<p class="form-error" id="form-error" role="alert" hidden></p><div class="dialog-actions"><button type="button" class="btn" data-action="close">${t('Cancel', 'Cancelar')}</button><button type="submit" class="btn btn-primary">${stock ? t('Save adjustment', 'Guardar ajuste') : modal.type === 'edit' ? t('Save changes', 'Guardar cambios') : t('Add product', 'Agregar producto')}</button></div></form>`;
  if (stock) updatePreview();
}

function openDialog(type, id) {
  previousFocus = document.activeElement;
  previousAction = { type, id };
  modal = { type, id };
  renderDialog();
  dialog.showModal();
  dialog.querySelector(type === 'stock' ? '[name="amount"]' : '[name="nameEn"]')?.focus();
}

function closeDialog() {
  dialog.close();
  modal = null;
  if (previousFocus?.isConnected) previousFocus.focus();
  else {
    const matchingAction = [...workspace.querySelectorAll('[data-action]')].find((button) => button.dataset.action === previousAction?.type && button.dataset.id === previousAction?.id);
    (matchingAction || workspace.querySelector('[data-action="add"]'))?.focus();
  }
}

function showError(code, fieldName) {
  const error = dialog.querySelector('#form-error');
  error.textContent = errorMessage(code);
  error.hidden = false;
  if (fieldName) {
    const input = dialog.querySelector(`[name="${fieldName}"]`);
    input?.setAttribute('aria-invalid', 'true');
    input?.setAttribute('aria-describedby', 'form-error');
    input?.focus();
  }
}

function validWhole(value, min = 0) {
  return typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)) && Number.isInteger(Number(value)) && Number(value) >= min && Number(value) <= 999999;
}

function updatePreview() {
  if (!modal || modal.type !== 'stock') return;
  const item = store.getState().items.find((product) => product.id === modal.id);
  const form = dialog.querySelector('form');
  const values = Object.fromEntries(new FormData(form));
  const preview = dialog.querySelector('#adjust-preview');
  const valid = validWhole(values.amount, 1);
  const next = item.quantity + (values.mode === 'remove' ? -1 : 1) * Number(values.amount);
  preview.textContent = valid ? `${t('Stock after adjustment:', 'Existencias después del ajuste:')} ${number(next)} ${t('units', 'unidades')}` : t('Enter the number of units to adjust.', 'Ingresa el número de unidades a ajustar.');
  preview.classList.toggle('invalid', valid && (next < 0 || next > 999999));
}

dialog.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.target));
  let result;
  let message;
  if (modal.type === 'stock') {
    if (!validWhole(values.amount, 1)) return showError('adjustment', 'amount');
    if (!values.reason.trim()) return showError('reason', 'reason');
    result = store.adjustStock(modal.id, Number(values.amount) * (values.mode === 'remove' ? -1 : 1), values.reason.trim());
    message = t('Stock adjustment saved.', 'Ajuste de existencias guardado.');
  } else {
    for (const key of ['nameEn', 'nameEs', 'sku']) if (!values[key].trim()) return showError('required', key);
    if (values.price.trim() === '' || !Number.isFinite(Number(values.price)) || Number(values.price) < 0 || Number(values.price) > 1000000) return showError('price', 'price');
    if (!validWhole(values.threshold)) return showError('quantity', 'threshold');
    if (modal.type === 'add' && !validWhole(values.quantity)) return showError('quantity', 'quantity');
    const input = { nameEn: values.nameEn.trim(), nameEs: values.nameEs.trim(), sku: values.sku.trim(), category: values.category, price: Number(values.price), threshold: Number(values.threshold) };
    if (modal.type === 'add') {
      input.quantity = Number(values.quantity);
      result = store.addProduct(input);
      message = t('Product added.', 'Producto agregado.');
    } else {
      result = store.editProduct(modal.id, input);
      message = t('Product updated.', 'Producto actualizado.');
    }
  }
  if (!result.ok) return showError(result.error, result.error === 'duplicate' || result.error === 'sku' ? 'sku' : undefined);
  closeDialog();
  announce(message);
});

dialog.addEventListener('input', (event) => {
  event.target.removeAttribute('aria-invalid');
  event.target.removeAttribute('aria-describedby');
  updatePreview();
});
dialog.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="close"]')) closeDialog();
});
dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeDialog(); });

workspace.addEventListener('click', (event) => {
  const view = event.target.closest('[data-view]');
  if (view) {
    state.view = view.dataset.view;
    render();
    workspace.querySelector('.workspace-nav [aria-current="page"]')?.focus({ preventScroll: true });
    return;
  }
  const action = event.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'clear') {
    state.search = ''; state.category = 'all'; state.status = 'all'; render();
    workspace.querySelector('#product-search')?.focus();
  } else openDialog(action.dataset.action, action.dataset.id);
});
workspace.addEventListener('input', (event) => {
  if (event.target.id === 'product-search') { state.search = event.target.value; renderTable(); }
});
workspace.addEventListener('change', (event) => {
  if (event.target.id === 'category-filter') state.category = event.target.value;
  else if (event.target.id === 'status-filter') state.status = event.target.value;
  else return;
  renderTable();
});

store.subscribe(render);
initShell({
  title: { en: 'Desktop inventory', es: 'Inventario de escritorio' },
  subtitle: { en: 'A complete workspace for everyday retail operations.', es: 'Un espacio completo para las operaciones comerciales diarias.' },
  onLanguageChange() {
    const draft = modal ? Object.fromEntries(new FormData(dialog.querySelector('form'))) : null;
    render();
    if (modal) renderDialog(draft);
    document.title = t('Inventory workspace — Pawki Demos', 'Espacio de inventario — Demos Pawki');
  },
  onReset() {
    if (modal) closeDialog();
    store.reset();
    announce(t('Sample inventory restored.', 'Inventario de muestra restaurado.'));
  },
});
render();
document.title = t('Inventory workspace — Pawki Demos', 'Espacio de inventario — Demos Pawki');
