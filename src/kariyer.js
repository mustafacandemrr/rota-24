import {lineup} from './motor.js'

// Para, görevler ve satın alınan araçlar. Çizimden ve arayüzden bağımsızdır:
// main.js olayları iletir, bildirimler `bildir` ile geri döner.
// Para tam lira olarak tutulur, kuruş yoktur.
const anahtar='rota24-kariyer-1'
export const baslangicAraci=2
export const fiyatlar=[45000,120000,0]
export const yarisOdulleri=[12000,8000,5500,3500,2500,1500]
export const proCarpani=1.75
export const kmUcreti=150
export const sollamaUcreti=40
export const zamanOdulu={taban:4000,cezaBasina:100,enAz:1500,rekor:3000}

export const gorevler=[
  {id:'km5',ad:'Motoru ısıt',aciklama:'Toplam 5 km sür',olcu:'km',hedef:5,odul:2000},
  {id:'solla10',ad:'Sabırsız sürücü',aciklama:'10 araç solla',olcu:'sollama',hedef:10,odul:2000},
  {id:'hiz140',ad:'Gaza bas',aciklama:'140 km/s hıza çık',olcu:'hiz',hedef:140,odul:2500},
  {id:'yaris1',ad:'İlk yarış',aciklama:'Bir yarışı bitir',olcu:'yaris',hedef:1,odul:3000},
  {id:'bolge6',ad:'Yol ezberi',aciklama:'6 bölümü sonuna kadar sür',olcu:'bolum',hedef:6,odul:3000},
  {id:'podyum1',ad:'Podyum',aciklama:'Bir yarışı ilk üçte bitir',olcu:'podyum',hedef:1,odul:5000},
  {id:'zaman1',ad:'Saate karşı',aciklama:'Zamana karşı sürüşü tamamla',olcu:'zaman',hedef:1,odul:4000},
  {id:'hiz180',ad:'Rüzgâr gibi',aciklama:'180 km/s hıza çık',olcu:'hiz',hedef:180,odul:5000},
  {id:'km50',ad:'Uzun yol',aciklama:'Toplam 50 km sür',olcu:'km',hedef:50,odul:5000},
  {id:'galibiyet1',ad:'İlk zafer',aciklama:'Bir yarış kazan',olcu:'galibiyet',hedef:1,odul:8000},
  {id:'solla100',ad:'Yolun hâkimi',aciklama:'100 araç solla',olcu:'sollama',hedef:100,odul:6000},
  {id:'temiz1',ad:'Çizik yok',aciklama:'Zamana karşı sürüşü cezasız bitir',olcu:'temiz',hedef:1,odul:10000},
  {id:'galibiyet3',ad:'Alışkanlık',aciklama:'3 yarış kazan',olcu:'galibiyet',hedef:3,odul:12000},
  {id:'hiz210',ad:'Korkusuz',aciklama:'210 km/s hıza çık',olcu:'hiz',hedef:210,odul:10000},
  {id:'km200',ad:'Yolun kurdu',aciklama:'Toplam 200 km sür',olcu:'km',hedef:200,odul:15000},
  {id:'pro1',ad:'Profesyonel',aciklama:'Pro zorlukta bir yarış kazan',olcu:'pro',hedef:1,odul:20000},
  {id:'garaj3',ad:'Üç anahtar',aciklama:'Üç arabanın her biriyle yarış kazan',olcu:'aracGalibiyeti',hedef:3,odul:25000},
  {id:'galibiyet10',ad:'Efsane',aciklama:'10 yarış kazan',olcu:'galibiyet',hedef:10,odul:30000}
]
const olculer=['km','sollama','hiz','yaris','bolum','podyum','zaman','galibiyet','temiz','pro']
export const lira=n=>'₺'+Math.floor(n).toLocaleString('tr-TR')
const sayi=v=>Number.isFinite(v)&&v>=0&&v<1e12?v:0

export class Kariyer{
  constructor(depo=null,bildir=()=>{}){
    this.depo=depo
    this.bildir=bildir
    this.para=0
    this.araclar=[baslangicAraci]
    this.biten=[]
    this.kazananAraclar=[]
    this.durum=Object.fromEntries(olculer.map(k=>[k,0]))
    this.sonuc=null
    this.oku()
    this.basla({d:0})
  }
  oku(){
    let veri
    try{veri=JSON.parse(this.depo?.getItem(anahtar))}catch{}
    if(!veri||typeof veri!=='object')return
    const liste=x=>Array.isArray(x)?x:[]
    const arac=i=>Number.isInteger(i)&&!!lineup[i]
    this.para=Math.floor(sayi(veri.para))
    this.araclar=[...new Set([baslangicAraci,...liste(veri.araclar).filter(arac)])]
    this.kazananAraclar=[...new Set(liste(veri.kazananAraclar).filter(arac))]
    this.biten=gorevler.map(g=>g.id).filter(id=>liste(veri.biten).includes(id))
    for(const k of olculer)this.durum[k]=sayi(veri.durum?.[k])
  }
  kaydet(){
    const {para,araclar,biten,kazananAraclar,durum}=this
    try{this.depo?.setItem(anahtar,JSON.stringify({para,araclar,biten,kazananAraclar,durum}))}catch{}
  }
  // Yeni bir sürüş başlarken çağrılır. Yol ancak bu noktadan ileri
  // gidildikçe sayılır, geri dönüp aynı yeri geçmek para kazandırmaz.
  basla(s){
    this.enIleri=s.d
    this.ucretliKm=0
    this.surusKazanci=0
    this.sonuc=null
  }
  ekle(tutar){
    this.para+=tutar
    this.surusKazanci+=tutar
  }
  adim(s){
    if(s.pair||!s.started)return
    const yol=s.d-this.enIleri
    if(yol>0){
      this.enIleri=s.d
      // Hız sabitleyiciyle giderken para, km ve hız görevleri işlemez.
      if(!s.autopilot){
        this.durum.km+=yol/1000
        if(!s.racing&&!s.competing){
          this.ucretliKm+=yol/1000
          if(this.ucretliKm>=1){
            this.ucretliKm-=1
            this.ekle(kmUcreti)
            this.bildir('+'+lira(kmUcreti)+'   ·   1 km',1.4)
            this.kaydet()
          }
        }
      }
    }
    if(!s.autopilot&&!s.wrecked&&s.vel>0&&s.kmh>this.durum.hiz)this.durum.hiz=s.kmh
    this.denetle()
  }
  solla(s){
    if(s.pair||s.autopilot)return
    this.durum.sollama++
    if(!s.racing&&!s.competing){
      this.ekle(sollamaUcreti)
      this.bildir('Sollama   +'+lira(sollamaUcreti),1.2)
    }
  }
  bolumBitti(s){
    // Bölümün ortasından başlanan sürüşte ilk bölüm sayılmaz.
    if(!s.pair&&!s.autopilot&&this.enIleri-s.entry>=3900)this.durum.bolum++
  }
  bitir(s,rekor=false){
    if(s.pair||this.sonuc)return
    const satirlar=[]
    const odul=(ad,tutar)=>{satirlar.push([ad,tutar]);this.ekle(tutar)}
    if(s.competing){
      const sira=s.race.place,pro=s.race.difficulty===1
      odul(sira+'. sıra ödülü',Math.round((yarisOdulleri[sira-1]||0)*(pro?proCarpani:1)))
      this.durum.yaris++
      if(sira<=3)this.durum.podyum++
      if(sira===1){
        this.durum.galibiyet++
        if(pro)this.durum.pro++
        if(!this.kazananAraclar.includes(s.carId))this.kazananAraclar.push(s.carId)
      }
    }else if(s.racing&&s.valid){
      const z=zamanOdulu
      odul('Bitirme ödülü',Math.max(z.enAz,z.taban-s.penalty*z.cezaBasina))
      if(rekor)odul('Kişisel rekor',z.rekor)
      this.durum.zaman++
      if(!s.penalty)this.durum.temiz++
    }else if(!s.racing&&this.surusKazanci)satirlar.push(['Sürüş kazancı',this.surusKazanci])
    this.sonuc=satirlar
    for(const g of this.denetle())satirlar.push(['Görev: '+g.ad,g.odul])
    this.kaydet()
  }
  ilerleme(g){
    return Math.min(g.hedef,g.olcu==='aracGalibiyeti'?this.kazananAraclar.length:this.durum[g.olcu])
  }
  tamam(g){return this.biten.includes(g.id)}
  denetle(){
    const yeni=gorevler.filter(g=>!this.tamam(g)&&this.ilerleme(g)>=g.hedef)
    for(const g of yeni){
      this.biten.push(g.id)
      this.ekle(g.odul)
      this.bildir('Görev tamam: '+g.ad+'   +'+lira(g.odul),4)
    }
    if(yeni.length)this.kaydet()
    return yeni
  }
  sahip(id){return this.araclar.includes(id)}
  satinAl(id){
    if(!lineup[id]||this.sahip(id)||this.para<fiyatlar[id])return false
    this.para-=fiyatlar[id]
    this.araclar.push(id)
    this.kaydet()
    return true
  }
}
