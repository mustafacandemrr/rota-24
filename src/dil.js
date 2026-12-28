// Arayüz çevirisi. Özgün İngilizce metinler kodda kalır, ekrana basılırken
// burada Türkçeye çevrilir. dilSec çağrılmazsa hiçbir şey değişmez (testler).
let etkin=''
export const dilSec=d=>{etkin=d;document.documentElement.lang=d||'en'}
export const turkce=()=>etkin==='tr'

const sozluk=new Map(Object.entries({
  // Menü
  'Resume':'Devam et','Drive':'Sür','Select':'Seç','Back':'Geri','Done':'Tamam','Cancel':'Vazgeç','Exit':'Çık',
  'Pause':'Mola','Settings':'Ayarlar','Garage':'Garaj','Design':'Tasarım','Controls':'Kontroller','The route':'Rota',
  'Scenic starts':'Manzaralı noktalar','Travel':'Yolculuk','Time trial':'Zamana karşı','Finish':'Bitiş','Splits':'Ara süreler',
  'Sector times':'Bölüm süreleri','Restart':'Baştan başla','Leave trial':'Sürüşü bırak','Continue':'Devam et',
  'Road race':'Yarış','Standings':'Sıralama','Leave race':'Yarıştan çık','Leave time trial':'Sürüşü bırak',
  'Change car':'Araba değiştir','Route map':'Harita','Photo mode':'Fotoğraf modu','Saved drive':'Kayıtlı sürüş',
  'Repair':'Tamir et','Cruise':'Hız sabitleyici','Stop cruise':'Sabitleyiciyi kapat',
  'Category':'Kategori','Less':'Azalt','More':'Artır','Rotate':'Çevir','Paint':'Renk','Prev':'Önceki','Next':'Sonraki',
  'Customise':'Özelleştir','Colour':'Renk','Livery':'Desen','Wheels':'Jant','Restore original':'Orijinale dön',
  'Start drive':'Sürüşe başla','Continue drive':'Sürüşe devam et','Start race':'Yarışı başlat','Difficulty':'Zorluk',
  'Start time trial':'Süreyi başlat','Personal best':'En iyi süren','Rival':'Rakip','Free drive':'Serbest sürüş',
  'Race again':'Tekrar yarış','Retry trial':'Tekrar dene','Drive again':'Tekrar sür','Winner':'Kazandın',
  'New personal best':'Yeni rekor','Drive complete':'Yol tamamlandı','Distance':'Mesafe','Time':'Süre',
  'Peak speed':'En yüksek hız','Penalties':'Ceza','Overtakes':'Sollama','Best ghost':'En iyi sürüşün',
  // Kontroller
  'Accelerate':'Gaz','Brake / Reverse':'Fren / geri','Steer':'Direksiyon','Handbrake':'El freni','Brake':'Fren',
  'Paddles down / up':'Vites küçült / büyüt','Recover & repair':'Yola dön ve tamir et','Camera':'Kamera',
  'Look left / right':'Sola / sağa bak','Look back':'Arkaya bak','Toggle HUD':'Göstergeleri gizle',
  'Sound / Next song':'Ses / sonraki şarkı','Fullscreen':'Tam ekran','Space':'Boşluk','Menu':'Menü',
  'Controller · Left stick to steer. Triggers for throttle and brake. Right stick to look around or pull it down to look back. LB and RB shift in Paddles mode. A for the handbrake, Y for camera, X for recovery and Menu to pause. In Photo mode, press C to cycle through three exterior views and four cabin views. Use F and G or LB and RB for aperture and focus.':
    'Oyun kolu · Sol çubuk direksiyon, tetikler gaz ve fren. Sağ çubukla etrafa bakarsın, aşağı çekince arkayı görürsün. Manuel viteste LB ve RB vites değiştirir. A el freni, Y kamera, X yola dönüş, Menu mola. Fotoğraf modunda C ile üç dış ve dört iç görünüm arasında geçersin. Diyafram ve netlik için F ve G ya da LB ve RB tuşlarını kullan.',
  'Slide the wheel left or right. Release to centre it.':'Direksiyonu sola veya sağa kaydır. Bırakınca ortalanır.',
  'Hold either direction. Slide between the two buttons to turn.':'Bir yöne basılı tut. Dönmek için iki düğme arasında kaydır.',
  'Pedals':'Pedallar','Cameras':'Kameralar',
  'Press the tall pedal for power or the wide one to brake. Hold the brake at a stop to reverse. Slide down to ease off.':'Uzun pedal gaz, geniş pedal fren. Dururken frene basılı tutarsan geri gider. Azaltmak için aşağı kaydır.',
  'Tap the viewfinder to switch views. Hold the mirror to look behind you.':'Görünüm değiştirmek için kamera simgesine dokun. Arkaya bakmak için aynaya basılı tut.',
  'Open Settings and select Touch to move the pedals or change steering and control size.':'Pedalların yerini, direksiyonu ve düğme boyutunu Ayarlar > Dokunmatik bölümünden değiştir.',
  'Tap a damage warning to repair your car. You can also choose Repair from Pause.':'Tamir için hasar uyarısına dokun. Mola menüsündeki Tamir et de aynı işi yapar.',
  // Garaj
  'Power':'Güç','Curb weight':'Ağırlık','Top speed':'Son hız',
  'Twin-turbo flat six':'Çift turbolu altı silindirli boksör','Naturally aspirated V10':'Atmosferik V10','Turbocharged V6':'Turbo V6',
  'Titanium':'Titanyum','Vermilion':'Kızıl','Giallo':'Sarı','Alpine':'Çam yeşili','Porcelain':'Porselen','Midnight':'Gece siyahı','Riviera':'Deniz mavisi','Barolo':'Bordo',
  'Plain':'Düz','Twin stripe':'Çift şerit','Tricolore':'Üç renk','Gloss':'Parlak','Satin':'Saten','Pearl':'Sedef',
  'Factory':'Fabrika','Silver':'Gümüş','Bronze':'Bronz','Graphite':'Grafit',
  // Rota
  'Choose a section to start a new drive there.':'Oradan yeni bir sürüşe başlamak için bir bölüm seç.',
  'Finish or leave the event to start from a different section.':'Başka bir bölümden başlamak için önce yarışı bitir veya bırak.',
  'Back to the start':'Başa dön','This will restart the entire route.':'Bütün rota baştan başlar.',
  'One road. Six sectors.':'Tek yol, altı bölüm.','Switch to free drive':'Serbest sürüşe geç',
  'End this race and continue from here in a repaired car.':'Yarışı bırak ve tamir edilmiş arabayla buradan devam et.',
  'End this attempt and continue driving from here.':'Bu denemeyi bırak ve buradan sürmeye devam et.',
  'Start a new drive here with your current car and paint.':'Şu anki arabanla buradan yeni bir sürüşe başla.',
  'Lakeside village':'Göl kıyısındaki köy','Island fortress':'Ada kalesi','Forest falls':'Orman şelalesi','San Luca square':'San Luca meydanı','Old harbour':'Eski liman','High viaduct':'Yüksek viyadük','Gondola line':'Teleferik hattı','Observatory':'Gözlemevi','Sunset crossing':'Gün batımı geçidi',
  'Follow the waterfront past the bell tower and stone houses.':'Çan kulesi ve taş evlerin önünden kıyıyı takip et.',
  'Look left across the water from the viaduct to Rocca dell’Airone.':'Viyadükten sola, suyun karşısındaki Rocca dell’Airone kalesine bak.',
  'The cascade drops into the creek on the right, beyond the timber rail.':'Şelale sağda, ahşap korkuluğun ötesindeki dereye dökülür.',
  'Pass the church and fountain in the old centre of San Luca.':'San Luca’nın eski merkezindeki kilise ve çeşmenin yanından geç.',
  'Look toward the boats and the vaulted boatyard on the left.':'Soldaki teknelere ve kemerli tersaneye bak.',
  'Drive out of the trees onto the long crossing above Val di Rocca.':'Ağaçların arasından Val di Rocca üstündeki uzun geçide çık.',
  'Watch the cabins cross above the snowy pass.':'Karlı geçidin üstünden geçen kabinleri izle.',
  'Look left at the moving telescope inside the zinc dome.':'Solda, çinko kubbenin içinde dönen teleskoba bak.',
  'Take the elevated curve along Costa d’Oro toward the coast.':'Costa d’Oro boyunca sahile inen yüksek viraja gir.',
  'Roll into the final bend beside the lighthouse and its turning beacon.':'Dönen ışığıyla deniz fenerinin yanındaki son viraja gir.',
  // Yarış
  'Start on throttle. The first car across the line wins. Watch for wet braking zones and slower cars in the tunnels.':'Gaza bastığında yarış başlar. Çizgiyi ilk geçen kazanır. Islak fren noktalarına ve tünellerdeki yavaş arabalara dikkat et.',
  'Pos':'Sıra','Driver':'Sürücü','Car':'Araba','Gap':'Fark','Result':'Sonuç','You':'Sen','Leader':'Lider','Level':'Başa baş',
  'Club':'Amatör','Pro':'Pro','Victory':'Kazandın','Position':'Sıra','Sector':'Bölüm','Total':'Toplam',
  'Pace':'Tempo','vs Pace':'Tempo farkı','vs Best run':'En iyine göre','PB':'Rekor',
  'Gold marks a faster personal sector.':'Altın renk, bölüm rekorunu gösterir.','Best sectors combined':'En iyi bölümlerin toplamı',
  // Ayarlar
  'Video':'Görüntü','Driving':'Sürüş','View':'Görünüm','Audio':'Ses','Touch':'Dokunmatik','Settings categories':'Ayar kategorileri',
  'Graphics':'Grafik','Higher detail draws more distant trees, rocks and road furniture.':'Yüksek ayrıntıda uzaktaki ağaçlar, kayalar ve yol öğeleri de çizilir.',
  'Adaptive resolution':'Uyarlanan çözünürlük','Adjust resolution while driving to keep the picture moving smoothly.':'Görüntü akıcı kalsın diye sürerken çözünürlüğü ayarlar.',
  'Frame limit':'Kare sınırı','Display follows your screen’s refresh rate.':'Ekran seçeneği ekranının yenileme hızını izler.',
  'Motion blur':'Hareket bulanıklığı','Soften the road and scenery at speed.':'Hızlanınca yolu ve manzarayı yumuşatır.',
  'Show FPS':'FPS göster','Display the average frame rate in the corner.':'Ortalama kare hızını köşede gösterir.',
  'Use the entire screen when supported by the browser.':'Tarayıcı destekliyorsa bütün ekranı kullanır.',
  'Handling':'Yol tutuş','Tour helps you hold a line. Sport gives the rear wheels more freedom to slide.':'Tur çizgini korumana yardım eder. Spor modunda arka tekerlekler daha rahat kayar.',
  'Transmission':'Vites','Shift manually with paddles or let the gearbox choose.':'Vitesi kendin değiştir veya otomatiğe bırak.',
  'Road traffic':'Trafik','Add passing cars and oncoming traffic in free drive.':'Serbest sürüşe trafik ekler. Kapalıyken sollama parası kazanamazsın.',
  'Time trial rival':'Zamana karşı rakip','Follow your best run or the reference car.':'En iyi sürüşünü veya referans arabayı takip et.',
  'Crash camera':'Kaza kamerası','Briefly slow down the view after a major collision.':'Büyük bir çarpışmada görüntüyü kısa süre yavaşlatır.',
  'Controller vibration':'Kol titreşimi','Feel steering load and impacts on supported controllers.':'Destekleyen kollarda direksiyon yükünü ve darbeleri hissettirir.',
  'Choose where to sit. Cycle cameras while driving with C.':'Bakış açını seç. Sürerken C ile değiştirebilirsin.',
  'Driver gloves':'Sürücünün elleri','Show the driver’s hands in the cockpit.':'Kokpitte sürücünün ellerini gösterir.',
  'Lighting':'Işık','Journey changes the sun as you drive the route.':'Yolculuk seçeneğinde güneş yol boyunca değişir.',
  'Weather':'Hava','Rain changes visibility, track temperature and tyre grip.':'Yağmur görüşü, yol sıcaklığını ve lastik tutuşunu etkiler.',
  'Instruments':'Göstergeler','Minimal removes the route map and tachometer.':'Sade seçeneği haritayı ve devir saatini kaldırır.',
  'Speed & distance':'Hız ve mesafe','Use miles and mph or kilometres and km/h.':'Mil ve mph ya da kilometre ve km/s kullan.',
  'Sound':'Ses','Mute or restore the entire mix.':'Bütün sesi kapatır veya açar.','Engine & road':'Motor ve yol',
  'Adjust the engine, traffic, weather and impact sounds.':'Motor, trafik, hava ve çarpışma seslerini ayarlar.',
  'Music':'Müzik','Set the volume of the in-car soundtrack.':'Araçtaki müziğin sesini ayarlar.',
  'Track':'Parça','Press N while driving to switch tracks.':'Sürerken N ile parça değiştir.',
  'Steering':'Direksiyon','Slide to steer precisely, or hold the left and right buttons.':'Hassas sürüş için kaydır ya da sol ve sağ düğmelere basılı tut.',
  'Steering travel':'Direksiyon mesafesi','Short needs less thumb movement to reach full lock.':'Kısa seçeneğinde tam dönüş için parmağını daha az oynatırsın.',
  'Pedal side':'Pedal tarafı','Swap steering and pedals for left-handed driving.':'Solaklar için direksiyon ile pedalların yerini değiştirir.',
  'Control size':'Düğme boyutu','Choose touch targets that fit your hands.':'Eline uygun düğme boyutunu seç.',
  'Visibility':'Belirginlik','Set the contrast of the controls over the road.':'Düğmelerin yol üstündeki belirginliğini ayarlar.',
  'Off in trial':'Süre tutulurken kapalı','Off in race':'Yarışta kapalı','Reduced motion':'Azaltılmış hareket','Slider only':'Sadece kaydırma','Unavailable':'Kullanılamıyor',
  'Slider':'Kaydırma','Buttons':'Düğmeler','Short':'Kısa','Standard':'Normal','Long':'Uzun','Small':'Küçük','Large':'Büyük','Subtle':'Hafif','Strong':'Güçlü',
  'Full':'Tam','Minimal':'Sade','Auto':'Otomatik','Low':'Düşük','Medium':'Orta','High':'Yüksek','X-High':'Çok yüksek','Ultra':'Ultra','Display':'Ekran',
  'Journey':'Yolculuk','Afternoon':'Öğleden sonra','Sunset':'Gün batımı','Changing':'Değişken','After rain':'Yağmur sonrası','Rain':'Yağmurlu','Dry':'Kuru',
  'Chase':'Takip','Wide':'Geniş','Hood':'Kaput','Bumper':'Tampon','Cockpit':'Kokpit',
  'Tour':'Tur','Sport':'Spor','tour':'tur','sport':'spor','Automatic':'Otomatik','Paddles':'Manuel','Pace car':'Tempo aracı','Off':'Kapalı','Left':'Sol','Right':'Sağ',
  // Fotoğraf
  'Light':'Işık','Save photo':'Fotoğrafı kaydet','Exposing…':'Çekiliyor…','Deep focus':'Tam netlik','Landscape':'Manzara','Wheel':'Direksiyon','Dials':'Göstergeler','Selector':'Vites kolu',
  'Three-quarter':'Çapraz','Nose':'Burun','Passenger':'Yolcu','Steering wheel':'Direksiyon','Centre console':'Orta konsol',
  'Drag to look around':'Bakmak için sürükle','Drag to orbit':'Döndürmek için sürükle','Scroll or pinch to zoom':'Yakınlaştırmak için kaydır',
  'Aperture':'Diyafram','Aperture (F)':'Diyafram (F)','Focus distance':'Netlik mesafesi','Focus distance (G)':'Netlik mesafesi (G)',
  // Sürüş ekranı
  'Hold for rear view':'Arkaya bakmak için basılı tut','Change camera':'Kamerayı değiştir','Toggle audio':'Sesi aç veya kapat','Toggle audio · M':'Sesi aç veya kapat · M','Pause · Escape':'Mola · Esc','Route ahead':'Öndeki yol',
  'Brake or reverse':'Fren veya geri','Slide left and right to steer':'Direksiyon için sola ve sağa kaydır','Steer left':'Sola dön','Steer right':'Sağa dön','Shift down':'Vites küçült','Shift up':'Vites büyüt',
  'Brake temperature high':'Frenler çok ısındı','Engine damage':'Motor hasarlı','Wheel damage':'Tekerlek hasarlı','Tap to repair':'Tamir için dokun','Press R to repair':'Tamir için R tuşuna bas',
  'Now playing':'Çalan','Fullscreen is unavailable in this browser':'Bu tarayıcıda tam ekran kullanılamıyor','Could not save this photo':'Fotoğraf kaydedilemedi',
  'Cruise is off during races':'Yarışta hız sabitleyici kapalı','Cruise is off during time trials':'Süre tutulurken hız sabitleyici kapalı','Too fast for that gear':'Bu vites için fazla hızlısın','Car repaired':'Araba tamir edildi',
  // Açılış
  'Starting grid':'Başlangıç çizgisi','Driving controls':'Sürüş kontrolleri','Opening the route':'Yol açılıyor','Loading the landscape':'Manzara yükleniyor','Preparing the road':'Yol hazırlanıyor','Preparing the light':'Işık hazırlanıyor','Ready at Lago di Sera':'Lago di Sera’da hazır',
  'WebGL 2 is unavailable. Enable graphics acceleration in your browser and refresh this page.':'WebGL 2 kullanılamıyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.',
  'Graphics paused. Waiting for the browser to restore WebGL.':'Grafikler durdu. Tarayıcının WebGL’i geri getirmesi bekleniyor.'
}))
const tekerlek={'Front left':'Sol ön','Front right':'Sağ ön','Rear left':'Sol arka','Rear right':'Sağ arka'}
const kaliplar=[
  [/^(\+?[\d.]+) s$/,(_,n)=>n+' sn'],
  [/^([\d.]+) hp$/,(_,n)=>n+' bg'],
  [/^([\d.]+) km\/h$/,(_,n)=>n+' km/s'],
  [/^(Next|Lead) ([\d.]+ (?:km|m|mi|ft))$/,(_,y,m)=>(y==='Next'?'Öndeki  ':'Fark  ')+m],
  [/^(PB|Pace) (.+)$/,(_,a,b)=>(a==='PB'?'Rekor  ':'Tempo  ')+b],
  [/^(\d) of (\d)$/,(_,a)=>a+'. oldun'],
  [/^(\d)(?:nd|rd|th) place$/,(_,a)=>a+'. sıra'],
  [/^(.+ (?:km|m|mi|ft)) left$/,(_,m)=>m+' kaldı'],
  [/^Impact \+(\d+) s$/,(_,n)=>'Çarpma   +'+n+' sn'],
  [/^Car repaired \+(\d+) s$/,(_,n)=>'Araba tamir edildi   +'+n+' sn'],
  [/^Sector (\d)$/,(_,n)=>'Bölüm '+n],
  [/^([\d:.]+ [−+±][\d.]+) s$/,(_,n)=>n+' sn'],
  [/^Recovering in (\d+) s$/,(_,n)=>'Yola dönüş: '+n+' sn'],
  [/^((?:Front|Rear) (?:left|right)) tyre burst$/,(_,w)=>tekerlek[w]+' lastik patladı'],
  [/^(\d) tyres burst$/,(_,n)=>n+' lastik patladı'],
  [/^((?:Front|Rear) (?:left|right)) losing pressure$/,(_,w)=>tekerlek[w]+' lastik hava kaçırıyor'],
  [/^Six cars to (.+)$/,(_,y)=>'Altı araba, tek hedef: '+y],
  [/^Drive all (.+) to (.+) against the clock\. .+$/,(_,km,y)=>km+' boyunca '+y+' noktasına kadar saate karşı sür. Trafik ve hız sabitleyici kapalı. Çarpmalar ve yola dönüşler süreye eklenir. Süre gaza basınca başlar.'],
  [/^Pick up at (.+) in the (.+)\. You.ll start .+$/,(_,km,a)=>a+' ile '+km+' noktasından devam et. Araban tamir edilmiş ve park hâlinde başlar.'],
  [/^The game could not load\. (.*)$/,(_,h)=>'Oyun yüklenemedi. '+h]
]
function tek(s){
  const hazir=sozluk.get(s)
  if(hazir!==undefined)return hazir
  for(const [k,f] of kaliplar)if(k.test(s))return s.replace(k,f)
}
export function cevir(metin){
  if(!etkin||typeof metin!=='string'||!/[A-Za-z]/.test(metin))return metin
  const [,bas,oz,son]=metin.match(/^(\s*)([\s\S]*?)(\s*)$/)
  const tum=tek(oz.replace(/\s+/g,' '))
  if(tum!==undefined)return bas+tum+son
  // "Bölüm 1 · 00:42" gibi birleşik satırları parça parça çevir.
  const parca=oz.split(/(\s+[/·]\s+|\s{2,}|\. (?=(?:Tap|Press) ))/)
  if(parca.length<3)return metin
  return bas+parca.map((p,i)=>i%2?p:tek(p.replace(/\s+/g,' '))??p).join('')+son
}
export function yerellestir(kok){
  if(!etkin||!kok)return
  const gez=dugum=>{
    for(const n of dugum.childNodes){
      if(n.nodeType===3){
        const yeni=cevir(n.nodeValue)
        if(yeni!==n.nodeValue)n.nodeValue=yeni
      }else if(n.nodeType===1&&n.nodeName!=='svg'&&n.nodeName!=='KBD')gez(n)
      else if(n.nodeName==='KBD'&&n.textContent==='Space')n.textContent='Boşluk'
    }
  }
  gez(kok)
  for(const e of kok.querySelectorAll('[title],[aria-label]'))for(const a of ['title','aria-label']){
    const v=e.getAttribute(a)
    if(v)e.setAttribute(a,cevir(v))
  }
}
