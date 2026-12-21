import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
const get=async path=>{const response=await fetch(`http://127.0.0.1:${process.env.ZEN_API_PORT||3001}/`+path);assert.equal(response.status,200);return response.json()}
test('Katalog referansları ve görseller',async()=>{
const db=await get('catalog')
assert.ok(db.products.length>=100&&db.categories.length>=10&&db.brands.length>=8)
assert.equal(new Set(db.products.map(p=>p.id)).size,db.products.length)
for(const p of db.products){assert.ok(db.brands.includes(p.brand)&&db.categories.some(c=>c.id===p.category));assert.ok(existsSync('public/'+p.image+'.webp'))}
})
for(const path of ['products','search'])test(path+' filtre, sıralama ve sayfalama',async()=>{
const url=path+'?q=yüzük&max=90000&sort=asc&limit=4'
const {items}=await get(url)
assert.equal(items.length,4)
assert.ok(items.every((x,i)=>x.name.includes('Yüzük')&&x.price<=90000&&(!i||items[i-1].price<=x.price)))
assert.ok((await get(url+'&page=2')).items.every(x=>!items.some(p=>p.id===x.id)))
})
test('Tüm okuma uçları',async()=>{for(const path of ['categories','brands','banners','stores','suggestions?q=kolye','fast','campaigns','popular','products/1','related/1'])await get(path)
assert.equal((await fetch(`http://127.0.0.1:${process.env.ZEN_API_PORT||3001}/products/9999`)).status,404)})


test('Görsel menüler ve yeni modeller',async()=>{
const {products}=await get('catalog')
const models=products.filter(p=>p.featured)
assert.equal(new Set(models.map(p=>p.image)).size,72)
assert.equal(new Set(models.map(p=>p.category)).size,12)
for(const p of models){assert.ok(p.style && p.price>0);assert.equal(models.filter(q=>q.category===p.category&&q.style===p.style).length,1)}
})
