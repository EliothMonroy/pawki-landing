const categories = new Set(['tech', 'office', 'home', 'accessories']);
const clone = value => JSON.parse(JSON.stringify(value));
const id = () => globalThis.crypto?.randomUUID?.() || `item-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const textValid = value => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 120;
const quantityValid = value => Number.isSafeInteger(value) && value >= 0 && value <= 999999;

function validate(input, items, ownId) {
  if (!textValid(input.nameEn) || !textValid(input.nameEs)) return 'required';
  if (typeof input.sku !== 'string' || !/^[A-Z0-9][A-Z0-9._-]{1,31}$/i.test(input.sku.trim())) return 'sku';
  if (items.some(item => item.id !== ownId && item.sku.toUpperCase() === input.sku.trim().toUpperCase())) return 'duplicate';
  if (!categories.has(input.category)) return 'category';
  if (!quantityValid(input.quantity) || !quantityValid(input.threshold)) return 'quantity';
  if (typeof input.price !== 'number' || !Number.isFinite(input.price) || input.price < 0 || input.price > 1000000) return 'price';
  return null;
}
function normalize(input, itemId) {
  return {id:itemId, nameEn:input.nameEn.trim(), nameEs:input.nameEs.trim(), sku:input.sku.trim().toUpperCase(), category:input.category, quantity:input.quantity, threshold:input.threshold, price:Math.round(input.price * 100) / 100};
}
function validState(value) {
  if (!value || value.version !== 1 || !Array.isArray(value.items) || !Array.isArray(value.activity) || value.items.length > 500 || value.activity.length > 100) return false;
  const ids = new Set();
  for (const item of value.items) {
    if (!item || !textValid(item.id) || ids.has(item.id) || validate(item, value.items, item.id)) return false;
    ids.add(item.id);
  }
  return value.activity.every(event => event && textValid(event.id) && textValid(event.itemId) && textValid(event.nameEn) && textValid(event.nameEs) && textValid(event.sku) && textValid(event.reason) && Number.isSafeInteger(event.delta) && event.delta !== 0 && Math.abs(event.delta) <= 999999 && typeof event.at === 'string' && Number.isFinite(Date.parse(event.at)));
}

export function createInventoryStore(key, seeds, storage) {
  let state = {version:1,items:clone(seeds),activity:[]};
  if (!validState(state)) throw new Error('Invalid sample inventory');
  let persistence = 'saved';
  const listeners = new Set();
  if (storage === undefined) {
    try { storage = globalThis.localStorage; } catch { storage = null; }
  }
  if (!storage) persistence = 'memory';
  else {
    try {
      const raw = storage.getItem(key);
      if (raw !== null) {
        try {
          const restored = JSON.parse(raw);
          if (!validState(restored)) throw new Error('Invalid saved inventory');
          state = restored;
        } catch {
          persistence = 'recovered';
          storage.setItem(key, JSON.stringify(state));
        }
      }
    } catch { persistence = 'memory'; }
  }
  function publish() {
    if (storage) {
      try { storage.setItem(key, JSON.stringify(state)); persistence = 'saved'; }
      catch { persistence = 'memory'; }
    }
    listeners.forEach(listener => listener());
  }
  return {
    getState: () => clone(state),
    status: () => persistence,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    addProduct(input) {
      if (state.items.length >= 500) return {ok:false,error:'quantity'};
      const error = validate(input, state.items);
      if (error) return {ok:false,error};
      const itemId = id();
      state.items.push(normalize(input,itemId));
      publish();
      return {ok:true,id:itemId};
    },
    editProduct(itemId,input) {
      const item = state.items.find(item => item.id === itemId);
      if (!item) return {ok:false,error:'missing'};
      const updated = {...input,quantity:item.quantity};
      const error = validate(updated,state.items,itemId);
      if (error) return {ok:false,error};
      Object.assign(item,normalize(updated,itemId));
      publish();
      return {ok:true,id:itemId};
    },
    adjustStock(itemId,delta,reason) {
      const item = state.items.find(item => item.id === itemId);
      if (!item) return {ok:false,error:'missing'};
      if (!Number.isSafeInteger(delta) || delta === 0) return {ok:false,error:'quantity'};
      if (!textValid(reason)) return {ok:false,error:'reason'};
      if (item.quantity + delta < 0) return {ok:false,error:'insufficient'};
      if (!quantityValid(item.quantity + delta)) return {ok:false,error:'quantity'};
      item.quantity += delta;
      state.activity.unshift({id:id(),itemId,nameEn:item.nameEn,nameEs:item.nameEs,sku:item.sku,delta,reason:reason.trim(),at:new Date().toISOString()});
      state.activity = state.activity.slice(0,100);
      publish();
      return {ok:true};
    },
    reset() { state = {version:1,items:clone(seeds),activity:[]}; publish(); return {ok:true}; },
  };
}

export function stockStatus(item) { return item.quantity === 0 ? 'out' : item.quantity <= item.threshold ? 'low' : 'healthy'; }
export function summarize(items) {
  return {products:items.length,units:items.reduce((sum,item)=>sum+item.quantity,0),low:items.filter(item=>stockStatus(item)!=='healthy').length,value:Math.round(items.reduce((sum,item)=>sum+item.quantity*item.price,0)*100)/100};
}
