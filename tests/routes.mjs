import assert from 'node:assert/strict'
const base=process.env.SITE || 'http://localhost:3000'
const db=await (await fetch('http://127.0.0.1:3001/catalog')).json()
const urls=new Set(['/',...db.products.map(p=>'/urun/'+p.id),...db.categories.map(c=>'/kategori/'+c.id),...db.brands.map(b=>'/marka/'+b),'/arama?q=kolye','/odeme/adres','/odeme/kargo','/odeme/odeme','/odeme/onay','/uyelik/kayit','/uyelik/sifre','/hesap/profil','/hesap/adresler','/hesap/favoriler','/hesap/siparisler','/hesap/siparis/Z1001','/hesap/yorumlar','/sepet'])
for(const url of urls){
const r=await fetch(base+url)
assert.equal(r.status,200,url)
const html=await r.text()
assert.ok(!html.includes('Katalog açılamadı'),url)
for(const [,link] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g))urls.add(link.replaceAll('&amp;','&'))
}
assert.equal((await fetch(base+'/urun/99999')).status,404)
console.log(urls.size+' adres yanıt verdi, geçersiz ürün 404 döndürdü.')
