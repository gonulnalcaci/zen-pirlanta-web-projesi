import {test} from 'node:test'
import {readdirSync,readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const files=(dir,suffix)=>readdirSync(dir,{recursive:true}).filter(f=>f.endsWith(suffix)).map(f=>dir+'/'+f)
const read=f=>readFileSync(f,'utf8')
test('PDF sayısal gereksinimleri',()=>{
for(const [dir,count] of Object.entries({pages:15,layouts:4,'components/atoms':15,'components/molecules':12,'components/organisms':8,stores:5,composables:6,middleware:3})){
const n=files(dir,['stores','composables','middleware'].includes(dir)?'.ts':'.vue').length
assert.ok(n>=count,dir+' '+n)
}
assert.ok(files('pages','.vue').filter(f=>f.includes('[')).length>=4)
assert.ok((read('types/index.ts').match(/export interface/g)||[]).length>=12)
})
test('Bileşen hiyerarşisi ve TypeScript',()=>{
for(const file of [...files('components','.vue'),...files('pages','.vue'),...files('layouts','.vue')]){
const s=read(file)
assert.match(s,/<script setup lang="ts">/,file)
assert.doesNotMatch(s,/\bany\b/,file)
if(file.includes('/atoms/')||file.includes('/molecules/'))assert.doesNotMatch(s,/useShop\(|useCart\(|useAuth\(|useUi\(|\$fetch\(|useFetch\(/,file)
}})
test('Kampanya ve menü bağlantıları',()=>{
const c=JSON.parse(read('server-api/data.json'))
assert.equal(c.banners.length,8)
for(const b of c.banners)assert.ok(b.link.startsWith('/'))
for(const id of [168,180,4,9,165,141,183,144])assert.ok(c.products.find(p=>p.id===id))
for(const file of ['AGENTS.md','AI-LOG.md','README.md','.env.example','firestore.rules','firebase.json'])assert.ok(existsSync(file))
})
