import test from 'node:test';
import assert from 'node:assert/strict';
import {createInventoryStore, stockStatus, summarize} from '../dist/demos/shared/inventory.js';

const seed = [{id:'a',nameEn:'Demo lamp',nameEs:'Lámpara demo',sku:'LP-01',category:'home',quantity:8,threshold:3,price:12.50}];
const memory = () => { const data = new Map(); return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}; };

test('stock changes persist with history and cannot remove more than available', () => {
  const storage=memory(); const store=createInventoryStore('test',seed,storage);
  assert.equal(store.adjustStock('a',-9,'Shipment').error,'insufficient');
  assert.equal(store.getState().items[0].quantity,8);
  assert.equal(store.adjustStock('a',-3,'Shipment').ok,true);
  assert.equal(store.getState().items[0].quantity,5);
  assert.equal(store.getState().activity[0].delta,-3);
  assert.equal(createInventoryStore('test',seed,storage).getState().items[0].quantity,5);
});
test('stock quantities reject blank, fractional, infinite, zero and oversized deltas', () => {
  const store=createInventoryStore('test',seed,memory());
  for(const delta of ['',1.5,Infinity,NaN,0,1000000]) assert.equal(store.adjustStock('a',delta,'Reason').ok,false);
  assert.equal(store.adjustStock('a',1,' ').error,'reason');
  assert.equal(store.adjustStock('missing',1,'Reason').error,'missing');
  assert.equal(store.getState().items[0].quantity,8);
});
test('SKU uniqueness ignores case and whitespace, product validation is strict', () => {
  const store=createInventoryStore('test',seed,memory());
  assert.equal(store.addProduct({...seed[0],sku:' lp-01 '}).error,'duplicate');
  for(const price of ['',NaN,Infinity,-1]) assert.equal(store.addProduct({...seed[0],sku:'NEW-1',price}).error,'price');
  assert.equal(store.addProduct({...seed[0],sku:'NEW-1',quantity:1.5}).error,'quantity');
  assert.equal(store.addProduct({...seed[0],sku:'NEW-1',nameEn:' '}).error,'required');
  assert.equal(store.addProduct({...seed[0],sku:'NEW-1',category:'invalid'}).error,'category');
  const result=store.addProduct({...seed[0],sku:'new-1',price:3.456});
  assert.equal(result.ok,true);
  assert.equal(store.getState().items.find(x=>x.id===result.id).price,3.46);
});
test('editing preserves identity and quantity and validates duplicate SKUs', () => {
  const store=createInventoryStore('test',seed,memory());
  const added=store.addProduct({...seed[0],sku:'B-02'});
  assert.equal(store.editProduct(added.id,{...seed[0]}).error,'duplicate');
  assert.equal(store.editProduct('a',{...seed[0],nameEn:'Updated',quantity:999}).ok,true);
  assert.equal(store.getState().items[0].quantity,8);
  assert.equal(store.getState().items[0].nameEn,'Updated');
});
test('independent keys and reset affect only the chosen inventory', () => {
  const storage=memory(); const desktop=createInventoryStore('desktop',seed,storage); const mobile=createInventoryStore('mobile',seed,storage);
  desktop.adjustStock('a',2,'Receive'); mobile.adjustStock('a',4,'Receive'); desktop.reset();
  assert.equal(desktop.getState().items[0].quantity,8);
  assert.equal(desktop.getState().activity.length,0);
  assert.equal(mobile.getState().items[0].quantity,12);
  assert.equal(createInventoryStore('mobile',seed,storage).getState().items[0].quantity,12);
});
test('invalid saved state recovers to seeds without breaking the app', () => {
  for(const raw of ['{broken',JSON.stringify({version:42}),JSON.stringify({version:1,items:[{...seed[0],quantity:-4}],activity:[]})]) {
    const storage=memory();storage.setItem('test',raw);const store=createInventoryStore('test',seed,storage);
    assert.equal(store.status(),'recovered'); assert.equal(store.getState().items[0].quantity,8);
  }
});
test('blocked and full storage still allow changes for the visit', () => {
  const blocked={getItem(){throw Error('Blocked');},setItem(){throw Error('Blocked');}};
  const store=createInventoryStore('test',seed,blocked);
  assert.equal(store.status(),'memory');assert.equal(store.adjustStock('a',2,'Receive').ok,true);
  assert.equal(store.getState().items[0].quantity,10);
  const full=createInventoryStore('test',seed,{getItem:()=>null,setItem(){throw Error('Full');}});
  full.adjustStock('a',1,'Receive');assert.equal(full.status(),'memory');assert.equal(full.getState().items[0].quantity,9);
});
test('snapshots cannot mutate store state and changes notify subscribers', () => {
  const store=createInventoryStore('test',seed,memory());let notifications=0;const unsubscribe=store.subscribe(()=>notifications++);
  store.getState().items[0].quantity=50;assert.equal(store.getState().items[0].quantity,8);
  store.adjustStock('a',1,'Receive');assert.equal(notifications,1);unsubscribe();store.reset();assert.equal(notifications,1);
});
test('summary and statuses derive from quantities including zero-stock items', () => {
  const items=[...seed,{...seed[0],id:'b',quantity:0},{...seed[0],id:'c',quantity:2}];
  assert.equal(stockStatus(items[0]),'healthy');assert.equal(stockStatus(items[1]),'out');assert.equal(stockStatus(items[2]),'low');
  assert.deepEqual(summarize(items),{products:3,units:10,low:2,value:125});
});
