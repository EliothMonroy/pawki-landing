import { t, icon, initShell, phoneFrame } from '../shared/ui.js';
import { createDeliverySimulation } from './simulation.js';

const simulation = createDeliverySimulation();
const app = document.querySelector('#demo-app');
const announcement = document.querySelector('#demo-announcement');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const route = 'M53 232 H122 Q134 232 134 220 V159 Q134 147 146 147 H234 Q246 147 246 135 V86 Q246 74 258 74 H322';
let screen = 'tracking';
let selectedPin = null;
let frame = null;
let lastPaint = -Infinity;
let announcedStatus = 'idle';
let hiddenPause = false;

function statusText(status) {
  return ({
    idle: t('Ready for pickup', 'Lista para recoger'),
    running: t('On the way', 'En camino'),
    paused: t('Delivery paused', 'Entrega en pausa'),
    delivered: t('Delivered', 'Entregada'),
  })[status];
}

function timeLabel(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}

function map() {
  return `<section class="go-map" aria-label="${t('Fictional map of Northfield', 'Mapa ficticio de Northfield')}">
    <svg class="go-map-art" viewBox="0 0 390 320" preserveAspectRatio="none" aria-hidden="true">
      <rect class="map-ground" width="390" height="320"/>
      <path class="map-park" d="M0 0H120V126Q120 133 110 133H0Z"/>
      <path class="map-pond" d="M19 32C27 16 51 23 53 44S30 72 19 58 11 47 19 32Z"/>
      <path class="map-park-path" d="M0 85C22 79 69 95 76 69S87 32 120 26M76 69L107 113"/>
      <g class="map-trees"><circle cx="92" cy="18" r="8"/><circle cx="17" cy="109" r="8"/><circle cx="45" cy="116" r="7"/><circle cx="98" cy="77" r="7"/><circle cx="15" cy="18" r="6"/><circle cx="59" cy="23" r="6"/></g>
      <g class="map-blocks">
        <rect x="151" y="5" width="34" height="51" rx="5"/><rect x="194" y="8" width="35" height="48" rx="4"/>
        <rect x="264" y="8" width="48" height="47" rx="5"/><rect x="324" y="8" width="47" height="47" rx="5"/>
        <rect x="150" y="92" width="35" height="35" rx="5"/><rect x="195" y="92" width="33" height="35" rx="5"/>
        <rect x="267" y="94" width="40" height="37" rx="5"/><rect x="319" y="94" width="51" height="37" rx="5"/>
        <rect x="15" y="166" width="44" height="45" rx="5"/><rect x="70" y="165" width="47" height="47" rx="5"/>
        <rect x="152" y="167" width="74" height="45" rx="5"/><rect x="265" y="167" width="47" height="44" rx="5"/><rect x="325" y="167" width="48" height="44" rx="5"/>
        <rect x="17" y="253" width="49" height="49" rx="5"/><rect x="78" y="253" width="37" height="57" rx="5"/>
        <rect x="155" y="253" width="68" height="43" rx="5"/><rect x="327" y="252" width="47" height="54" rx="5"/>
      </g>
      <path class="map-garden" d="M263 251H310V320H263Z"/>
      <g class="map-trees"><circle cx="276" cy="265" r="6"/><circle cx="296" cy="278" r="6"/><circle cx="277" cy="300" r="6"/></g>
      <path class="map-road-edge" d="M134 0V320M246 0V320M134 74H390M0 147H390M0 232H390M190 232V320M320 147V232"/>
      <path class="map-road" d="M134 0V320M246 0V320M134 74H390M0 147H390M0 232H390M190 232V320M320 147V232"/>
      <path class="map-route-halo" d="${route}"/>
      <path id="delivery-route" class="map-route" d="${route}"/>
      <path id="delivery-route-done" class="map-route-done" d="${route}"/>
      <circle class="map-origin" cx="53" cy="232" r="5"/>
      <g class="map-labels">
        <text x="61" y="99" text-anchor="middle" class="map-park-label">${t('Linden Park', 'Parque Linden')}</text>
        <text x="77" y="141" text-anchor="middle">${t('Linden Ave', 'Av. Linden')}</text>
        <text x="289" y="66" text-anchor="middle">${t('Calla Street', 'Calle Calla')}</text>
        <text x="143" y="193" transform="rotate(-90 143 193)">${t('Oak Lane', 'Calle Roble')}</text>
        <text x="302" y="224" text-anchor="middle">${t('Market Street', 'Calle Mercado')}</text>
        <text x="189" y="196" text-anchor="middle" class="map-building-label">${t('MARKET', 'MERCADO')}</text>
        <text x="49" y="274" text-anchor="middle" class="map-building-label">${t('HUB', 'CENTRO')}</text>
      </g>
    </svg>
    <div class="go-map-caption"><span class="go-live-dot"></span>${t('NORTHFIELD ROUTE', 'RUTA NORTHFIELD')}</div>
    <span class="go-compass" aria-hidden="true"><span>↑</span>N</span>
    <button type="button" class="map-pin destination-pin" data-action="destination" aria-label="${t('Inspect delivery destination', 'Ver destino de entrega')}" aria-pressed="${selectedPin === 'destination'}" aria-controls="pin-inspector">${icon('pin')}</button>
    <button type="button" class="map-pin courier-pin" data-action="courier" aria-label="${t('Inspect courier', 'Ver repartidor')}" aria-pressed="${selectedPin === 'courier'}" aria-controls="pin-inspector">${icon('truck')}</button>
    <span class="go-map-footnote">${t('Fictional map', 'Mapa ficticio')}</span>
  </section>`;
}

function pinInspector() {
  if (!selectedPin) return '<div id="pin-inspector" hidden></div>';
  const courier = selectedPin === 'courier';
  return `<aside id="pin-inspector" class="go-pin-card">
    <span class="go-small-icon">${icon(courier ? 'truck' : 'pin')}</span>
    <div><strong>${courier ? 'Alex Morgan' : t('Your destination', 'Tu destino')}</strong><p>${courier ? t('Courier · Electric bicycle', 'Repartidor · Bicicleta eléctrica') : t('18 Calla Street · Northfield', 'Calle Calla 18 · Northfield')}</p></div>
    <button type="button" class="go-close" data-action="close-pin" aria-label="${t('Close map details', 'Cerrar detalles del mapa')}">${icon('close')}</button>
  </aside>`;
}

function milestones() {
  return `<ol class="go-milestones" aria-label="${t('Delivery milestones', 'Etapas de la entrega')}">
    <li data-milestone="pickup"><span class="milestone-mark">${icon('check')}</span><span><strong>${t('Picked up', 'Recogida')}</strong><small>${t('Northfield hub', 'Centro Northfield')}</small></span></li>
    <li data-milestone="transit"><span class="milestone-mark">${icon('truck')}</span><span><strong>${t('On the way', 'En camino')}</strong><small>${t('Your neighborhood', 'Tu vecindario')}</small></span></li>
    <li data-milestone="delivered"><span class="milestone-mark">${icon('pin')}</span><span><strong>${t('Delivered', 'Entregada')}</strong><small>${t('18 Calla Street', 'Calle Calla 18')}</small></span></li>
  </ol>`;
}

function controls() {
  return `<div class="go-controls">
    <button type="button" class="btn btn-primary go-primary" data-action="toggle"></button>
    <button type="button" class="btn go-restart" data-action="restart" aria-label="${t('Restart delivery simulation', 'Reiniciar simulación de entrega')}">${icon('refresh')}<span>${t('Restart', 'Reiniciar')}</span></button>
  </div><p class="go-simulation-note">${t('A 40-second simulated journey', 'Un recorrido simulado de 40 segundos')}</p>
  <p class="go-hidden-note" ${hiddenPause ? '' : 'hidden'}>${t('Paused while you were away. Resume when you’re ready.', 'Se pausó al salir de la página. Continúa cuando quieras.')}</p>`;
}

function tracking() {
  return `${map()}${pinInspector()}
    <section class="go-tracking-panel" aria-label="${t('Delivery progress', 'Progreso de la entrega')}">
      <div class="go-order-heading"><div><p class="go-eyebrow">${t('YOUR DELIVERY', 'TU ENTREGA')} <span>PK–0842</span></p><h2 data-status-heading></h2></div><span class="go-parcel-icon">${icon('box')}</span></div>
      <div class="go-arrival"><div><span data-arrival-label>${t('Estimated arrival', 'Llegada estimada')}</span><strong data-arrival-time>00:40</strong></div><span class="go-status"><span></span><b data-status></b></span></div>
      <div class="go-progress-track" role="progressbar" aria-label="${t('Delivery progress', 'Progreso de la entrega')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span data-progress-fill></span></div>
      <div class="go-progress-meta"><span data-progress-copy></span><span data-distance></span></div>
      ${controls()}
      <div class="go-courier-row"><span class="go-avatar" aria-hidden="true">AM</span><div><strong>Alex Morgan</strong><span>${t('Your courier', 'Tu repartidor')}</span></div><span class="go-courier-rating">★ 4.9</span></div>
      ${milestones()}
      <button type="button" class="go-parcel-link" data-screen="details"><span>${icon('box')}<span><strong>${t('The everyday essentials', 'Lo esencial de cada día')}</strong><small>${t('1 parcel · Studio North', '1 paquete · Studio North')}</small></span></span>${icon('chevron')}</button>
    </section>`;
}

function details() {
  return `<section class="go-details">
    <div class="go-detail-heading"><span class="go-large-parcel">${icon('box')}</span><p class="go-eyebrow">${t('ORDER', 'PEDIDO')} PK–0842</p><h2>${t('Good things, on the way.', 'Lo bueno está en camino.')}</h2><p>${t('A little delivery from Studio North.', 'Un pequeño envío de Studio North.')}</p><span class="go-status"><span></span><b data-status></b></span></div>
    <div class="go-detail-card"><h3>${t('Inside your parcel', 'Dentro de tu paquete')}</h3><div class="go-item"><span class="go-item-art" aria-hidden="true">${icon('box')}</span><div><strong>${t('Everyday essentials kit', 'Kit de uso diario')}</strong><span>${t('Notebook, pen & travel cup', 'Libreta, pluma y vaso de viaje')}</span><small>${t('Quantity: 1', 'Cantidad: 1')}</small></div></div><dl class="go-specs"><div><dt>${t('Weight', 'Peso')}</dt><dd>0.8 kg</dd></div><div><dt>${t('Size', 'Tamaño')}</dt><dd>24 × 18 × 10 cm</dd></div><div><dt>${t('Service', 'Servicio')}</dt><dd>${t('Standard delivery', 'Entrega estándar')}</dd></div></dl></div>
    <div class="go-detail-card go-addresses"><h3>${t('A short journey', 'Un recorrido cercano')}</h3><div class="go-address"><span class="go-address-dot"></span><div><small>${t('FROM', 'ORIGEN')}</small><strong>${t('Northfield hub', 'Centro Northfield')}</strong><p>${t('4 Market Street, Northfield', 'Calle Mercado 4, Northfield')}</p></div></div><div class="go-address"><span class="go-address-dot destination"></span><div><small>${t('TO', 'DESTINO')}</small><strong>Maya Rivera</strong><p>${t('18 Calla Street, Northfield', 'Calle Calla 18, Northfield')}</p></div></div></div>
    <div class="go-detail-card"><h3>${t('Delivery timeline', 'Seguimiento de la entrega')}</h3>${milestones()}</div>
    <button type="button" class="go-route-link" data-screen="tracking">${icon('pin')}${t('Back to tracking', 'Volver al seguimiento')}${icon('arrow')}</button>
    ${controls()}
  </section>`;
}

function render() {
  const scrollTop = app.querySelector('.phone-content')?.scrollTop || 0;
  const content = `<div class="go-app"><header class="go-header"><a href="#tracking" class="go-brand" data-screen="tracking" aria-label="${t('Pawki Go tracking', 'Seguimiento Pawki Go')}"><span>${icon('box')}</span>Pawki <b>Go</b></a><span class="go-header-label">${screen === 'tracking' ? t('TRACKING', 'SEGUIMIENTO') : t('PARCEL DETAILS', 'EL PAQUETE')}</span></header>${screen === 'tracking' ? tracking() : details()}</div>`;
  const navigation = `<button type="button" class="go-tab ${screen === 'tracking' ? 'is-active' : ''}" data-screen="tracking" ${screen === 'tracking' ? 'aria-current="page"' : ''}>${icon('pin')}<span>${t('Tracking', 'Seguimiento')}</span></button><button type="button" class="go-tab ${screen === 'details' ? 'is-active' : ''}" data-screen="details" ${screen === 'details' ? 'aria-current="page"' : ''}>${icon('box')}<span>${t('Details', 'Detalles')}</span></button>`;
  app.innerHTML = phoneFrame(content, navigation);
  app.querySelector('.phone-content').scrollTop = scrollTop;
  updateUI();
}

function updateUI() {
  const state = simulation.getState();
  app.dataset.deliveryStatus = state.status;
  const delivered = state.status === 'delivered';
  const progress = Math.round(state.progress * 100);
  app.querySelectorAll('[data-status]').forEach(element => { element.textContent = statusText(state.status); });
  const heading = app.querySelector('[data-status-heading]');
  if (heading) heading.textContent = delivered ? t('Right where it belongs.', 'Llegó a su destino.') : state.status === 'idle' ? t('Your parcel is ready.', 'Tu paquete está listo.') : t('A little closer to you.', 'Cada vez más cerca.');
  const arrivalLabel = app.querySelector('[data-arrival-label]');
  if (arrivalLabel) arrivalLabel.textContent = delivered ? t('Journey complete', 'Recorrido completo') : t('Estimated arrival', 'Llegada estimada');
  const arrivalTime = app.querySelector('[data-arrival-time]');
  if (arrivalTime) arrivalTime.textContent = delivered ? t('Arrived', 'Llegó') : timeLabel(state.remainingMs);
  const progressFill = app.querySelector('[data-progress-fill]');
  if (progressFill) progressFill.style.width = `${progress}%`;
  app.querySelector('[role="progressbar"]')?.setAttribute('aria-valuenow', String(progress));
  const progressCopy = app.querySelector('[data-progress-copy]');
  if (progressCopy) progressCopy.textContent = `${progress}% ${t('of the journey', 'del recorrido')}`;
  const distance = app.querySelector('[data-distance]');
  if (distance) distance.textContent = `${(1.8 * (1 - state.progress)).toFixed(1)} km ${t('left', 'restantes')}`;
  const primary = app.querySelector('[data-action="toggle"]');
  const primaryLabel = ({ idle: t('Start delivery', 'Iniciar entrega'), running: t('Pause journey', 'Pausar recorrido'), paused: t('Resume journey', 'Continuar recorrido'), delivered: t('Delivery complete', 'Entrega completada') })[state.status];
  // Only replace controls when their state changes, preserving keyboard focus during frames.
  if (primary.dataset.controlStatus !== state.status || primary.dataset.controlLabel !== primaryLabel) {
    primary.innerHTML = `${icon(delivered ? 'check' : state.status === 'running' ? 'pause' : 'play')}<span>${primaryLabel}</span>`;
    primary.dataset.controlStatus = state.status;
    primary.dataset.controlLabel = primaryLabel;
    primary.disabled = delivered;
  }
  app.querySelectorAll('[data-milestone]').forEach(element => {
    const milestone = element.dataset.milestone;
    const done = milestone === 'pickup' ? state.status !== 'idle' : delivered;
    const current = milestone === 'pickup' ? state.status === 'idle' : milestone === 'transit' ? !delivered && state.status !== 'idle' : delivered;
    element.classList.toggle('is-done', done);
    element.classList.toggle('is-current', current);
    if (current) element.setAttribute('aria-current', 'step'); else element.removeAttribute('aria-current');
  });
  const path = app.querySelector('#delivery-route');
  if (path) {
    const length = path.getTotalLength();
    const point = path.getPointAtLength(length * state.progress);
    const courier = app.querySelector('.courier-pin');
    courier.style.left = `${point.x / 390 * 100}%`;
    courier.style.top = `${point.y / 320 * 100}%`;
    const completedRoute = app.querySelector('#delivery-route-done');
    completedRoute.style.strokeDasharray = `${length} ${length}`;
    completedRoute.style.strokeDashoffset = `${length * (1 - state.progress)}`;
  }
  const hiddenNote = app.querySelector('.go-hidden-note');
  if (hiddenNote) hiddenNote.hidden = !hiddenPause;
  if (state.status !== announcedStatus) {
    announcement.textContent = statusText(state.status);
    announcedStatus = state.status;
  }
}

function cancelFrame() {
  if (frame !== null) window.cancelAnimationFrame(frame);
  frame = null;
}

function animate(now) {
  frame = null;
  if (document.hidden || simulation.getState().status !== 'running') return;
  simulation.tick(now);
  // Reduced motion moves once per second instead of following every animation frame.
  if (!reducedMotion.matches || now - lastPaint >= 1000 || simulation.getState().status === 'delivered') {
    updateUI();
    lastPaint = now;
  }
  if (simulation.getState().status === 'running') frame = window.requestAnimationFrame(animate);
}

function startFrames() {
  cancelFrame();
  lastPaint = performance.now();
  if (!document.hidden && simulation.getState().status === 'running') frame = window.requestAnimationFrame(animate);
}

function restart() {
  cancelFrame();
  simulation.restart();
  hiddenPause = false;
  updateUI();
  announcement.textContent = t('Delivery reset. Start when you’re ready.', 'Entrega reiniciada. Inicia cuando quieras.');
}

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action], [data-screen]');
  if (!button || !app.contains(button)) return;
  event.preventDefault();
  if (button.dataset.screen) {
    screen = button.dataset.screen;
    selectedPin = null;
    render();
    app.querySelector('.phone-content').scrollTop = 0;
    app.querySelector(`.go-tab[data-screen="${screen}"]`)?.focus({ preventScroll: true });
    return;
  }
  const action = button.dataset.action;
  if (action === 'toggle') {
    const state = simulation.getState();
    const now = performance.now();
    hiddenPause = false;
    if (state.status === 'idle') simulation.start(now);
    else if (state.status === 'running') simulation.pause(now);
    else if (state.status === 'paused') simulation.resume(now);
    updateUI();
    startFrames();
  } else if (action === 'restart') {
    restart();
  } else {
    const previousPin = selectedPin;
    selectedPin = action === 'close-pin' || selectedPin === action ? null : action;
    render();
    app.querySelector(`[data-action="${action === 'close-pin' ? previousPin : action}"]`)?.focus({ preventScroll: true });
  }
});

function pauseForVisibility() {
  cancelFrame();
  if (simulation.getState().status === 'running') {
    simulation.pause(performance.now());
    hiddenPause = simulation.getState().status === 'paused';
    updateUI();
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseForVisibility();
});
window.addEventListener('pagehide', pauseForVisibility);
reducedMotion.addEventListener('change', () => { lastPaint = -Infinity; updateUI(); });

initShell({
  title: { en: 'Delivery, in motion.', es: 'Entregas en movimiento.' },
  subtitle: { en: 'Follow one parcel from pickup to doorstep.', es: 'Sigue un paquete desde la recogida hasta su destino.' },
  onLanguageChange: render,
  onReset: restart,
});
render();
