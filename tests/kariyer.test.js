import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Kariyer,gorevler,fiyatlar,kmUcreti,sollamaUcreti,yarisOdulleri,proCarpani} from '../src/kariyer.js'

const depo=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}}
const surus=(x={})=>({d:0,entry:0,started:true,vel:20,kmh:72,penalty:0,valid:true,racing:false,competing:false,carId:2,...x})
const yaris=(place,difficulty=0,carId=2)=>surus({competing:true,carId,race:{place,difficulty}})

test('Başlangıçta para yok, sadece bedava araba açık',()=>{
  const k=new Kariyer(depo())
  assert.equal(k.para,0)
  assert.deepEqual([0,1,2].map(i=>k.sahip(i)),[false,false,true])
  assert.equal(new Set(gorevler.map(g=>g.id)).size,gorevler.length)
})
test('Serbest sürüş km başına öder, geri dönüş ve hız sabitleyici ödemez',()=>{
  const k=new Kariyer(depo()),s=surus()
  k.basla(s)
  for(s.d=0;s.d<=2050;s.d+=10)k.adim(s)
  assert.equal(k.para,2*kmUcreti)
  s.d=500;for(;s.d<=2050;s.d+=10)k.adim(s)
  assert.equal(k.para,2*kmUcreti)
  s.autopilot=true;for(;s.d<=4500;s.d+=10)k.adim(s)
  assert.equal(k.para,2*kmUcreti)
  // Sabitleyiciyle geçilen yol sonradan da ödenmez.
  s.autopilot=false;s.d+=10;k.adim(s)
  assert.equal(k.para,2*kmUcreti)
})
test('Yarış ödülü sıraya ve zorluğa göre bir kez ödenir',()=>{
  for(const [sira,pro] of [[1,0],[4,0],[6,1]]){
    const k=new Kariyer(depo()),s=yaris(sira,pro)
    k.basla(s);k.bitir(s);const para=k.para;k.bitir(s)
    assert.equal(k.para,para)
    assert.equal(k.sonuc[0][1],Math.round(yarisOdulleri[sira-1]*(pro?proCarpani:1)))
    assert.equal(k.sonuc.reduce((t,v)=>t+v[1],0),para)
  }
})
test('Görevler bir kez öder ve kayıttan sonra tekrar ödemez',()=>{
  const d=depo(),k=new Kariyer(d),s=surus()
  for(let i=0;i<10;i++)k.solla(s)
  k.adim(s);k.adim(s)
  const beklenen=10*sollamaUcreti+gorevler.find(g=>g.id==='solla10').odul
  assert.equal(k.para,beklenen)
  const yeni=new Kariyer(d)
  assert.equal(yeni.para,beklenen)
  assert.deepEqual(yeni.denetle(),[])
})
test('Geçersiz veya cezalı zaman sürüşü',()=>{
  const k=new Kariyer(depo())
  k.basla(surus());k.bitir(surus({racing:true,valid:false}))
  assert.equal(k.para,0)
  k.basla(surus());k.bitir(surus({racing:true,penalty:500}))
  assert.equal(k.sonuc[0][1],1500)
  assert.equal(k.durum.temiz,0)
})
test('Araba ancak para yetince ve bir kez alınır, bozuk kayıt oyunu bozmaz',()=>{
  const d=depo(),k=new Kariyer(d)
  assert.equal(k.satinAl(0),false)
  k.para=fiyatlar[0]+5
  assert.equal(k.satinAl(0),true)
  assert.equal(k.satinAl(0),false)
  assert.equal(k.para,5)
  assert(new Kariyer(d).sahip(0))
  for(const kotu of ['{','null','[]','{"para":-5,"araclar":[9,"x"],"durum":{"km":"a"},"biten":["yok"]}']){
    const y=new Kariyer({getItem:()=>kotu,setItem(){}})
    assert.equal(y.para,0);assert.deepEqual(y.araclar,[2]);assert.equal(y.durum.km,0);assert.deepEqual(y.biten,[])
  }
})
test('Her görev ulaşılabilir ve tüm arabaları almaya para yeter',()=>{
  const k=new Kariyer(depo())
  for(const arac of [0,1,2])for(let i=0;i<4;i++){const s=yaris(1,1,arac);k.basla(s);k.bitir(s)}
  assert(k.tamam(gorevler.find(g=>g.id==='garaj3')))
  assert(k.para>fiyatlar[0]+fiyatlar[1])
})
