---
title: "Bufferbloat Nedir? İnternetiniz Yük Altında Neden Takılır?"
seoTitle: "Bufferbloat Nedir? Nedenleri, Testi ve Çözümü"
description: "Bufferbloat nedir? Bağlantınız meşgulken ping'in neden fırladığını, bunu nasıl test edeceğinizi ve SQM ile akıllı kuyruk ayarlarının gecikmeyi nasıl kalıcı olarak çözdüğünü öğrenin."
excerpt: "Biri indirme başlattığı anda oyunlar takılıyor ve görüntülü görüşmeler kesiliyorsa, büyük ihtimalle sebep bufferbloat'tır. Ne olduğunu, nasıl ölçüleceğini ve nasıl düzeltileceğini anlatıyoruz."
category: "Gaming & Latency"
tags: ["bufferbloat", "gecikme", "ping", "modem ayarları", "oyun"]
keywords: ["bufferbloat nedir", "bufferbloat testi", "bufferbloat nasıl düzeltilir", "indirme yaparken ping yükseliyor", "yük altında gecikme", "sqm modem ayarı"]
date: "2026-11-06"
coverAlt: "Büyük bir indirme sürerken taşan modem tamponunun ping grafiğinde ani yükselmeye yol açtığını gösteren, bufferbloat'ı anlatan illüstrasyon"
faq:
  - q: "Bufferbloat basitçe nedir?"
    a: "Bufferbloat, bağlantınız meşgulken modem ve router'ların kuyrukta çok fazla paket tutmasından kaynaklanan ek gecikmedir. Hızınız normal görünür, ancak ping keskin biçimde yükselir; bu yüzden biri yükleme ya da indirme yaptığında oyunlar, görüntülü görüşmeler ve web gezintisi gecikmeli hissettirir."
  - q: "Bufferbloat sorunum olup olmadığını nasıl anlarım?"
    a: "Bağlantı boştayken ölçtüğünüz ping ile hız testi veya büyük bir indirme sırasındaki ping'i karşılaştırın. Gecikme yük altında yaklaşık 30-50 ms'den fazla artıyorsa belirgin bir bufferbloat sorununuz var demektir; 100 ms veya daha fazla artış ciddi kabul edilir."
  - q: "Daha yüksek bant genişliği bufferbloat'ı çözer mi?"
    a: "Her zaman değil. Daha hızlı bir paket hattın daha seyrek dolmasını sağlayabilir, ancak hat her dolduğunda aşırı büyük tamponlar yine aynı gecikme sıçramalarına neden olur. Asıl çözüm SQM gibi daha akıllı kuyruk yönetimidir."
  - q: "Router'da SQM nedir?"
    a: "SQM (Smart Queue Management, Akıllı Kuyruk Yönetimi), trafiği hat hızınızın biraz altında şekillendiren ve kuyrukları kısa tutmak için fq_codel veya CAKE gibi algoritmalar kullanan bir router özelliğidir. Böylece bağlantı tamamen kullanılırken bile gecikme düşük kalır."
  - q: "Bufferbloat oyunları etkiler mi?"
    a: "Evet. Çevrim içi oyunlar küçük ve zamana duyarlı paketler gönderir. Bu paketler indirme veya yükleme trafiğinin oluşturduğu bir kuyruğun arkasında sıkışınca, hızlı bir bağlantıda bile karakterin geri sekmesi (rubber-banding), gecikmeli vuruşlar ve ping sıçramaları yaşarsınız."
---

**Bufferbloat**, internet bağlantınız meşgulken yaşadığınız gecikmedir: bir router veya modem olması gerekenden çok daha fazla veriyi kuyruğa alır ve oyun komutlarınız ya da görüşmedeki sesiniz dahil her paket sırada bekler. Bağlantı hızı normal görünür, ancak biri büyük bir indirme ya da yükleme başlattığı anda ping 20 ms'den birkaç yüz milisaniyeye fırlayabilir. "Hızlı" bir bağlantının hâlâ yavaş ve tepkisiz hissettirmesinin en yaygın nedenlerinden biri budur.

**Öne çıkanlar**

- Bufferbloat bir bant genişliği sorunu değil, gecikme sorunudur.
- En belirgin işaret: ping boştayken iyidir ama indirme, yükleme veya hız testi sırasında fırlar.
- Yükleme hatları daha dar olduğu için yükleme trafiği (bulut yedeklemeleri, görüntülü görüşmeler, dosya paylaşımı) sık görülen bir tetikleyicidir.
- En etkili çözüm, router'ınızda fq_codel veya CAKE gibi algoritmalar kullanan Akıllı Kuyruk Yönetimi'dir (SQM).
- Tek başına daha hızlı bir paket genellikle sorunu çözmez.

## Bufferbloat nasıl oluşur?

Her router, modem ve ağ cihazında tampon (buffer) bulunur: paketler gönderilebileceklerinden daha hızlı geldiğinde onları geçici olarak tutan küçük bellek alanları. Tamponlar faydalıdır. Kısa veri patlamalarını emer ve gereksiz paket kaybını önlerler.

Sorun boyuttadır. Bellek ucuzladı ve pek çok cihaz yüzlerce milisaniyelik, hatta bazen saniyelerce veriyi tutabilen tamponlarla geliyor. Bağlantınız büyük bir indirme veya yükleme nedeniyle doyduğunda bu tampon dolar ve dolu kalır.

Çoğu indirmenin arkasındaki protokol olan TCP, paket kaybı algılayana kadar gönderim hızını artırır. Tampon çok büyük olduğunda paketler uzun süre düşürülmez, yalnızca bekler. Böylece TCP göndermeye devam eder, kuyruk büyümeye devam eder ve her yeni paket sıranın en sonuna eklenir. 20 ms'de ulaşması gereken bir oyun paketi, kuyruktaki büyük miktarda indirme verisinin arkasında kalıp 300 ms sonra varabilir.

### Neden genellikle router'ınızda veya modeminizde oluşur?

Bufferbloat, yol üzerindeki en yavaş bağlantı olan **darboğazda** birikir. Çoğu evde bu, modeminiz ile internet servis sağlayıcınız (İSS) arasındaki bağlantıdır; özellikle de yükleme tarafı. Ev ağınız kendi içinde 1 Gbps hızında çalışabilir, ancak paketiniz 20 Mbps yükleme sunuyorsa paketler tam orada birikir. Sinyal zayıf olduğunda Wi-Fi de bir darboğaz hâline gelebilir.

## Bufferbloat'ı nasıl hissedersiniz?

Hız testleri çoğu zaman yalnızca indirme ve yükleme hızını gösterdiği için bufferbloat göz önünde saklanır. Yaygın belirtiler:

- **Oyun:** evde başka biri internet kullandığında ping sıçramaları, geri sekme ve vuruşların geç algılanması. Gecikme hedefleri için [oyun için iyi ping kaç olmalı](/tr/blog/what-is-a-good-ping-for-gaming) yazımıza göz atın.
- **Görüntülü görüşmeler:** bir bulut yedeklemesi veya yükleme başladığında sesiniz robotikleşir ya da görüntünüz donar.
- **Web gezintisi:** büyük bir indirme sırasında, indirme hızlı olsa bile sayfaların yüklenmeye başlaması birkaç saniye sürer.
- **Akıllı hoparlörler ve sesli asistanlar:** ağ meşgulken belirgin şekilde yavaş yanıtlar.

Sorun indirme biter bitmez ortadan kalkıyorsa, suçlu büyük ihtimalle zayıf sinyal veya yavaş paket değil, bufferbloat'tır.

## Bufferbloat nasıl test edilir?

Amaç, bağlantı boştayken ölçülen gecikmeyi tamamen yüklüyken ölçülen gecikmeyle karşılaştırmaktır. Bunu zaten elinizde olan araçlarla yapabilirsiniz.

1. Wi-Fi sorunları sonuçları bulandırmasın diye, mümkünse bilgisayarınızı router'a Ethernet kablosuyla bağlayın.
2. Diğer cihazlardaki yoğun trafiği (yayın izleme, indirmeler, yedeklemeler) duraklatın.
3. Boştaki gecikmeyi [ping testimizle](/tr/tools/ping-test) veya bir terminalden `ping 8.8.8.8` komutuyla ölçün (macOS ve Linux'ta durdurmak için Ctrl+C'ye basın; Windows'ta `ping -t 8.8.8.8` kullanın).
4. Bir terminal penceresinde ping'i çalışır durumda bırakın, ardından tarayıcınızda [tam bir hız testi](/tr) başlatın.
5. İndirme aşamasında ve ardından yükleme aşamasında ping sürelerini izleyin.
6. Artışı not edin. Boştaki ve yük altındaki ping arasındaki fark, sizin bufferbloat değerinizdir.

### Sonuçlar nasıl yorumlanır?

| Yük altında ping artışı | Ne anlama gelir | Ne fark edersiniz |
|---|---|---|
| 5 ms'nin altı | Mükemmel, pratikte bufferbloat yok | Hiçbir şey; oyunlar ve görüşmeler akıcı kalır |
| 5–30 ms | Hafif | Çoğu kullanıcı nadiren fark eder |
| 30–100 ms | Orta | Hat meşgulken oyunlarda ara sıra gecikme ve kesik kesik görüşmeler |
| 100–300 ms | Ciddi | Biri indirme yaptığında oyunlar ve görüşmeler zorlanır |
| 300 ms'nin üstü | Çok ciddi | Web gezintisi ağırlaşır; gerçek zamanlı uygulamalar yük altında kullanılamaz hâle gelir |

Bu aralıklar resmî bir standart değil, yaygın kabul gören pratik ölçütlerdir. Yükleme aşaması indirme aşamasından çok daha büyük bir sıçramaya yol açıyorsa, çözümlerinizi yüklemeye odaklayın. Jitter da bufferbloat ile birlikte artma eğiliminde olduğundan [jitter ve paket kaybı nedir](/tr/blog/what-is-jitter-and-packet-loss) yazımızı da okumanızı öneririz.

## Bufferbloat nasıl düzeltilir?

### 1. SQM'yi veya akıllı kuyruk ayarlarını etkinleştirin

**Akıllı Kuyruk Yönetimi (SQM)** en etkili çözümdür. İki şey yapar: trafiğinizi gerçek hat hızınızın biraz altında sınırlar, böylece kuyruk modemde veya İSS ekipmanında değil, kontrolünüzdeki router'da oluşur; ayrıca kuyrukları kısa tutan ve küçük, zamana duyarlı paketlere adil sıra veren **fq_codel** veya **CAKE** gibi modern kuyruklama algoritmaları kullanır.

Router üreticileri farklı adlar kullanır, bu yüzden şunları arayın:

- "Smart Queue Management", "SQM" veya "Smart Queues"
- fq_codel veya CAKE seçenekleri sunan "Adaptive QoS" ya da "Bant Genişliği Yönetimi"
- Oyuncu router'larındaki "anti-bufferbloat" veya "gecikme optimizasyonu" ayarları

OpenWrt gibi üçüncü taraf yazılımlar, desteklenen pek çok router'da SQM içerir.

### 2. Şekillendirme hızını doğru ayarlayın

SQM yalnızca gerçek hızınızın altında şekillendirme yaptığında işe yarar.

1. Günün farklı saatlerinde Ethernet ile birkaç hız testi yapın ve tipik indirme ve yükleme hızlarınızı not edin.
2. SQM'nin indirme sınırını ölçtüğünüz indirme hızının yaklaşık %85–95'ine ayarlayın.
3. Yükleme sınırını ölçtüğünüz yükleme hızının yaklaşık %85–95'ine ayarlayın.
4. Yük altındaki ping'i yeniden test edin. Sıçramalar devam ediyorsa sınırları biraz daha düşürün.

Sürekli düşük gecikme karşılığında en yüksek hızınızdan küçük bir pay vermiş olursunuz; çoğu oyuncu ve uzaktan çalışan bu takastan memnundur.

### 3. Önemli cihazlara öncelik vermek için QoS kullanın

Router'ınızda SQM yoksa, bir oyun konsoluna veya iş bilgisayarına öncelik veren geleneksel QoS (Quality of Service, Hizmet Kalitesi) yardımcı olabilir. Kuyruğu küçültmediği için SQM kadar etkili değildir, ancak önemli trafiği sıranın önüne taşıyabilir.

### 4. Yoğun yükleme yapan uygulamaları kontrol altına alın

Bulut fotoğraf yedeklemesi, dosya senkronizasyonu, görüntü yükleyen güvenlik kameraları ve oyun konsolu yüklemeleri dar bir yükleme hattını doldurabilir. Bunları gece saatlerine planlayın veya uygulamanın ayarlarından yükleme hızlarını sınırlayın.

### 5. Modeminizi ve Wi-Fi'nizi kontrol edin

Bazı eski kablo modemler yükleme tarafında bufferbloat'a özellikle yatkındır. Ekipmanınızı İSS'nizden kiralıyorsanız daha yeni bir model olup olmadığını sorun. Yeni DOCSIS 3.1 modemler, yükleme tarafındaki bufferbloat'ı azaltabilen Aktif Kuyruk Yönetimi'ni (AQM) destekler. Zayıf bir Wi-Fi bağlantısı da kendi kuyruğunu oluşturabilir, bu yüzden sinyali iyileştirmek işe yarar; bkz. [Ethernet mi Wi-Fi mı](/tr/blog/ethernet-vs-wifi).

## Daha hızlı bir internet paketi bufferbloat'ı çözer mi?

Yalnızca kısmen. Daha hızlı bir paket, bağlantınızın daha seyrek dolması demektir; bu yüzden gecikmeyi daha az fark edebilirsiniz. Ancak hat dolduğunda, ister bir oyun güncellemesi, ister 4K yayın, ister büyük bir bulut senkronizasyonu yüzünden olsun, aşırı büyük bir tampon aynı şekilde davranır. Pek çok kişi paketini yükseltir, indirmelerin hızlandığını görür ama konsol her yama indirdiğinde oyunlarının hâlâ takıldığını fark eder.

Kuyruk yönetimi sorunun nedenini çözer; bant genişliği ise yalnızca sorunu ne sıklıkla tetiklediğinizi azaltır. Önceliğiniz gecikmeyse, iyi bir router'da SQM çoğu zaman paket yükseltmesinden daha fazla iyileşme sağlar.

## Sonuç

Bufferbloat, bir bağlantının testte hızlı çıkıp yine de ağır hissettirmesinin nedenidir: modeminiz veya router'ınızdaki aşırı büyük kuyruklar, hat meşgulken her paketi bekletir. Çözüm daha fazla hız değil, daha akıllı kuyruklamadır; ideal olarak gerçek hat hızınızın hemen altına ayarlanmış, fq_codel veya CAKE kullanan SQM.

İşe ölçerek başlayın. Ping'inizi izlerken [bir hız testi yapın](/tr), boştaki ve yük altındaki gecikmeyi karşılaştırın; aradaki fark yaklaşık 30 ms'den fazlaysa akıllı kuyruk ayarlarını açıp yeniden test etmeye değer.
