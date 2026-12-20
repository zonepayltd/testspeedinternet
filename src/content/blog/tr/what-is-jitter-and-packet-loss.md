---
title: "Jitter ve Paket Kaybı Nedir? Nasıl Test Edilir ve Düzeltilir?"
seoTitle: "Jitter ve Paket Kaybı: Test ve Çözüm Rehberi"
description: "Jitter ve paket kaybının ne olduğunu, hangi değerlerin iyi ya da kötü sayıldığını, Windows ve macOS'ta nasıl test edileceğini ve gerçekten işe yarayan çözümleri öğrenin."
excerpt: "Jitter ve paket kaybı, hızınız iyi görünse bile kesik kesik görüşmelere ve ani gecikme sıçramalarına yol açar. Ne anlama geldiklerini, nasıl ölçüleceklerini ve nasıl düzeltileceklerini anlatıyoruz."
category: "Gaming & Latency"
tags: ["jitter", "paket kaybı", "gecikme", "ping", "çevrim içi oyun"]
keywords: ["jitter nedir", "paket kaybı nedir", "paket kaybı nasıl düzeltilir", "jitter testi", "oyun için iyi jitter değeri", "paket kaybı testi", "jitter ve paket kaybı"]
date: "2026-11-06"
coverAlt: "Veri paketlerinin düzensiz aralıklarla ulaştığını ve bazılarının kaybolduğunu gösteren, bir ağ bağlantısındaki jitter ve paket kaybını anlatan illüstrasyon"
faq:
  - q: "İyi bir jitter değeri kaçtır?"
    a: "Çoğu kullanım için yaklaşık 30 ms'nin altındaki jitter kabul edilebilir, 10 ms'nin altı ise çok iyidir. Rekabetçi oyuncular ve sık görüntülü görüşme yapanlar tek haneli jitter hedeflemelidir."
  - q: "Ne kadar paket kaybı kabul edilebilir?"
    a: "İdeali %0'dır. %1'in altındaki ara sıra kayıplar genellikle fark edilmez, ancak sürekli olarak %1-2'nin üzerindeki kayıplar görüşmelerde duyulabilir aksaklıklara ve oyunlarda geri sekmelere yol açar."
  - q: "Wi-Fi paket kaybına neden olabilir mi?"
    a: "Evet. Parazit, zayıf sinyal ve kalabalık kanallar Wi-Fi çerçevelerinin yeniden gönderilmesine veya düşürülmesine yol açar; bu da jitter ve paket kaybı olarak ortaya çıkar. Ethernet kablosuyla test etmek, Wi-Fi'nin sorumlu olup olmadığını anlamanın en hızlı yoludur."
  - q: "Jitter ile ping aynı şey mi?"
    a: "Hayır. Ping, gidiş-dönüşün ne kadar sürdüğüdür; jitter ise bu sürenin bir paketten diğerine ne kadar değiştiğidir. Bir bağlantının ortalama ping'i düşük ama jitter'ı yüksek olabilir ve bu durumda bağlantı yine de dengesiz hissettirir."
  - q: "İnternet sağlayıcım paket kaybını düzeltebilir mi?"
    a: "Kendi ekipmanınızı devre dışı bıraktıktan sonra kablolu bağlantıda bile kayıp görülüyorsa, sorun büyük ihtimalle hatta veya İSS'nizin ağındadır. Günün farklı saatlerinde test sonuçları toplayın ve bunlarla destek ekibine başvurun."
---

**Jitter**, veri paketlerinin bağlantınız üzerinden ulaşma sürelerindeki değişkenliktir; **paket kaybı** ise hiç ulaşmayan paketlerin oranıdır. Her ikisi de hızı değil, bağlantının *kalitesini* ölçer. Bu yüzden testte 500 Mbps çıkan bir hat bile robotik sesli görüşmelere ve oyunlarda ani gecikme sıçramalarına neden olabilir. İyi haber şu ki ikisi de bir dakika içinde ölçülebilir ve nedenlerin çoğu evde düzeltilebilir.

**Öne çıkanlar**

- Yaklaşık 30 ms'nin altındaki jitter çoğu kişi için yeterlidir; oyun ve görüşmeler için 10 ms'nin altı idealdir.
- Paket kaybı %0 olmalıdır. Düzenli olarak %1'in üzerindeki her değer, düzeltilmeye değer gerçek bir sorundur.
- Evlerde en yaygın iki neden Wi-Fi paraziti ve tıkanmış bağlantıdır (bufferbloat).
- Ethernet üzerinden test etmek, Wi-Fi sorunlarını İSS sorunlarından tek adımda ayırır.
- Gerçek zamanlı uygulamalar (görüşmeler, oyunlar, bulut oyun), indirmelere veya video izlemeye göre çok daha fazla etkilenir.

## Jitter en basit hâliyle nedir?

Cihazınız bir sunucuyla her iletişim kurduğunda veriler küçük paketlere bölünür. İdeal durumda her paket yolculuğu aynı sürede tamamlar. Gerçekte ise gecikme dalgalanır: bir paket 20 ms'de, sonraki 45 ms'de, bir sonraki 22 ms'de ulaşır. İşte bu dalgalanma jitter'dır ve genellikle ardışık gecikme ölçümleri arasındaki ortalama fark olarak milisaniye cinsinden gösterilir.

Jitter önemlidir, çünkü gerçek zamanlı uygulamalar paketleri düzenli bir ritimle almak ister. Bir görüntülü görüşme uygulaması sesi çok küçük dilimler hâlinde çalar; bir dilim geç gelirse uygulama ya bekler (gecikme ekler) ya da onu atlar (aksamaya neden olur). Uygulamalar bunu yumuşatmak için bir **jitter tamponu** kullanır, ancak jitter ne kadar büyükse bu tamponun da o kadar büyük olması gerekir ve konuşmada o kadar fazla gecikme duyarsınız.

### Jitter, ping ve gecikme farkı

**Gecikme (latency)**, bir paketin hedefine ulaşması için geçen süredir; **ping** ise gidiş-dönüş gecikmesini ölçmek için kullanılan yaygın araç ve bu ölçümün adıdır. Jitter, bir dizi ping ölçümünden elde edilir: ölçümlerin ne kadar *tutarlı* olduğunu anlatır. Gecikme hedeflerine daha ayrıntılı bakmak için [oyun için iyi ping kaç olmalı](/tr/blog/what-is-a-good-ping-for-gaming) rehberimize göz atın.

## Paket kaybı nedir?

Paket kaybı, gönderilen paketlerden hedefine hiç ulaşmayanların yüzdesidir. Ağlar bir miktar kayba tolerans gösterecek şekilde tasarlanmıştır. İndirmeler ve web sayfaları için TCP gibi protokoller eksik paketleri yeniden gönderir; bu yüzden çoğunlukla bir hata değil, yavaşlama fark edersiniz.

Gerçek zamanlı trafik ise farklıdır. Sesli ve görüntülü görüşmeler ile pek çok çevrim içi oyun, yeniden gönderilen bir paketin işe yaramayacak kadar geç geleceği protokoller kullanır. Görüşmede kaybolan bir paket yarım kalan bir kelimeye, oyunda ise ışınlanan bir karaktere ya da isabet etmeyen bir atışa dönüşür. Bu uygulamalarda küçük miktarlardaki kayıplar bile fark edilebilir.

## İyi ve kötü jitter ile paket kaybı değerleri nelerdir?

Tek bir resmî eşik yoktur, ancak aşağıdaki aralıklar VoIP ve oyun sağlayıcılarının yaygın olarak kullandığı önerileri yansıtır. Bunları pratik ölçütler olarak değerlendirin.

| Ölçüt | Mükemmel | Kabul edilebilir | Belirgin sorunlar |
|---|---|---|---|
| Jitter | 10 ms'nin altı | 10–30 ms | 30 ms'nin üstü |
| Paket kaybı | %0 | %1'in altı | %1–2 veya daha fazla |
| Ping (karşılaştırma için) | 30 ms'nin altı | 30–80 ms | 100 ms'nin üstü |

Bilmeye değer birkaç ayrıntı var. Kısa bir sıçrama içeren tek bir test pek bir şey ifade etmez; birkaç testte tutarlı çıkan sonuçlar ise önemlidir. Ayrıca yalnızca başka biri yükleme veya indirme yaparken ortaya çıkan jitter, aşağıda ele aldığımız çok belirli bir nedene işaret eder.

## Jitter ve paket kaybı nasıl test edilir?

Jitter'ı tarayıcınızda, paket kaybını ise bilgisayarınızda zaten yerleşik olan araçlarla ölçebilirsiniz.

### Jitter'ı tarayıcınızda test edin

1. Temiz bir referans değer istiyorsanız diğer cihazlardaki indirmeleri, bulut yedeklemelerini ve video yayınlarını kapatın.
2. [Ücretsiz bir hız testi yapın](/tr) ve indirme ile yükleme hızlarının yanındaki ping ve jitter değerlerini not edin.
3. Jitter'ın sabit olup olmadığını görmek için testi birkaç dakika arayla iki üç kez tekrarlayın.
4. Başka bir cihaz video izlerken veya dosya yüklerken testi bir kez daha çalıştırın. Yük altında jitter'da büyük bir artış güçlü bir ipucudur.

Yalnızca gecikmeye odaklanmak istiyorsanız, özel [ping testimiz](/tr/tools/ping-test) art arda gecikme ölçümleri yapar ve ne kadar tutarlı olduklarını gösterir.

### Windows'ta paket kaybını test edin

1. Windows tuşuna basın, `cmd` yazın ve Komut İstemi'ni açın.
2. Herkese açık bir DNS sunucusuna 100 ping göndermek için `ping -n 100 8.8.8.8` komutunu çalıştırın.
3. İşlem bitince özet satırına bakın: gönderilen, alınan paket sayısını ve kayıp yüzdesini gösterir.
4. Atlama atlama (hop-by-hop) bir görünüm için `pathping 8.8.8.8` komutunu çalıştırın. Birkaç dakika sürer, ancak kaybın rotanın neresinde başladığını gösterir.

### macOS veya Linux'ta paket kaybını test edin

1. Terminal'i açın.
2. `ping -c 100 8.8.8.8` komutunu çalıştırın.
3. Sondaki özette "packet loss" yüzdesini okuyun.
4. Trafiğinizin izlediği yolu görmek için `traceroute 8.8.8.8` komutunu deneyin.

Bir uyarı: internet üzerindeki bazı router'lar ping yanıtlarını bilerek düşük önceliğe alır. `pathping` veya `traceroute` çıktısında aradaki bir atlamada kayıp görüyor ama son hedefte *görmüyorsanız*, sorun genellikle o atlamada değildir. Önemli olan, bir atlamada başlayıp sona kadar devam eden kayıptır.

## Jitter ve paket kaybına ne neden olur?

Sorunların çoğu birkaç kategoriye ayrılır ve burada, tipik bir evde suçlu çıkma sıklıklarına göre kabaca sıralanmıştır.

### Wi-Fi paraziti ve zayıf sinyal

Wi-Fi ortak kullanılan bir radyo ortamıdır. Komşuların ağları, mikrodalga fırınlar, Bluetooth cihazlar, kalın duvarlar ve router'a olan mesafe, çerçevelerin başarısız olmasına ve yeniden gönderilmesine yol açar. Yeniden gönderimler jitter olarak görünür; tekrar tekrar başarısız olan çerçeveler ise paket kaybına dönüşür. 2,4 GHz bandı özellikle apartmanlarda çok kalabalıktır.

### Kendi bağlantınızdaki tıkanıklık (bufferbloat)

Bağlantınız bir bulut yedeklemesi, oyun indirmesi veya birinin video yüklemesi yüzünden doyduğunda router'ınızın kuyruğu dolar. Paketler sırada bekler, gecikme şişer ve jitter fırlar. Bu etkiye bufferbloat denir ve oyunların "sadece akşamları" takılmasının en yaygın nedenlerinden biridir. Ayrıntılı açıklamayı [bufferbloat nedir](/tr/blog/what-is-bufferbloat) yazımızda bulabilirsiniz.

### Arızalı kablolar, portlar veya ekipman

Hasarlı bir Ethernet kablosu, gevşek bir koaksiyel konnektör, aşırı ısınan bir router veya eskimiş bir modem, aralıklı olarak paket düşürebilir. Eski powerline adaptörleri de sık rastlanan bir jitter kaynağıdır.

### İSS ve ağ sorunları

DSL hattındaki gürültü, kablo internetteki sinyal sorunları, yoğun saatlerde tıkanan mahalle düğümleri veya İSS'niz ile oyun sunucusu arasındaki kötü bir rota; evde yapacağınız hiçbir ayarın çözemeyeceği kayıp ve jitter'a yol açabilir.

### Cihaz düzeyindeki sorunlar

Güncel olmayan ağ sürücüleri, Wi-Fi adaptörlerindeki agresif güç tasarrufu ayarları ve arka plan uygulamaları (senkronizasyon istemcileri, güncellemeler), ağdaki diğer cihazlar sorunsuzken tek bir cihazda jitter'a neden olabilir.

## Jitter ve paket kaybı nasıl düzeltilir?

Bu adımları sırayla uygulayın. Her adım ya sorunu çözer ya da sorunun nerede olduğunu daraltır.

1. **Modemi ve router'ı yeniden başlatın.** 30 saniye kapalı tutup tekrar açın. Bellek sızıntılarını ve takılı kalmış durumları temizler, üstelik ücretsizdir.
2. **Ethernet kablosuyla test edin.** Bilgisayarınızı doğrudan router'a bağlayıp yeniden test edin. Jitter ve kayıp ortadan kalkıyorsa sorun Wi-Fi'dedir. [Ethernet mi Wi-Fi mı karşılaştırmamız](/tr/blog/ethernet-vs-wifi), kablolu bağlantının neden bu kadar daha tutarlı olduğunu açıklıyor.
3. **Sorun Wi-Fi ise Wi-Fi'yi iyileştirin.** Router'a yaklaşın, 5 GHz bandına geçin, daha az kalabalık bir kanala geçin veya uzak odalar için bir mesh düğümü ekleyin.
4. **Rekabet eden trafiği durdurun.** Görüşmeler ve maçlar sırasında bulut yedeklemelerini, büyük indirmeleri ve oyun güncellemelerini duraklatın. Diğer cihazları da kontrol edin.
5. **QoS veya Akıllı Kuyruk Yönetimi'ni etkinleştirin.** Pek çok router QoS sunar; bazıları ise yük altındaki gecikmeyi büyük ölçüde azaltan SQM özellikleri (genellikle fq_codel veya CAKE olarak etiketlenir) sunar. Bufferbloat kaynaklı jitter için en etkili çözüm budur.
6. **Şüpheli donanımı değiştirin.** Ethernet kablosunu değiştirin, farklı bir router portu deneyin ve koaksiyel konnektörlerin elle sıkılmış olduğundan emin olun. Modeminiz birkaç yaşındaysa ya da İSS tarafından verilmiş eski bir modelse, değişim talep edin.
7. **Sürücüleri ve yazılımı güncelleyin.** Router yazılımınızı (firmware) ve bilgisayarınızın ağ adaptörü sürücüsünü güncelleyin; Windows dizüstü bilgisayarlarda Wi-Fi adaptörünün güç tasarrufunu kapatın.
8. **Kanıtlarla İSS'nize başvurun.** Rekabet eden trafik durdurulmuşken kablolu bağlantıda kayıp devam ediyorsa, günün farklı saatlerinde birkaç `ping` sonucunu kaydedin ve destek ekibiyle paylaşın. Somut rakamlar, "internetim kötü" demekten çok daha hızlı bir şekilde üst birime iletilir.

## Jitter veya paket kaybı hız testi sonuçlarını etkiler mi?

Kısmen. Paket kaybı, TCP kayıp algıladığında yavaşladığı için ölçülen indirme ve yükleme hızlarını düşürür. Jitter ise tek başına hız sonuçlarını mutlaka düşürmez; hızlı bir sonucun görüşmelerde ve oyunlarda kötü bir deneyimle bir arada olabilmesinin nedeni de tam olarak budur. Bu yüzden yalnızca öne çıkan Mbps değerine değil, ping ve jitter rakamlarına da bakmaya değer. [Nasıl çalışır](/tr/how-it-works) sayfamız her ölçütün nasıl ölçüldüğünü açıklıyor.

## Sonuç

Jitter ve paket kaybı, internetinizin "hızlı" olduğu hâlde görüşmelerin kesildiği ve oyunların takıldığı can sıkıcı durumları açıklar. Jitter'ı 30 ms'nin altında (ideal olarak 10'un altında), paket kaybını ise %0'da tutmayı hedefleyin ve sorunların nerede başladığını bulmak için hem Wi-Fi hem de Ethernet üzerinden test edin.

Evdeki sorunların çoğu Wi-Fi parazitine veya doymuş bir bağlantıya dayanır ve ikisini de kendiniz düzeltebilirsiniz. Hızlı bir testle [ping ve jitter değerlerinizi şimdi kontrol edin](/tr), ardından yukarıdaki çözümleri uygulayın; sorun kablolu bağlantıda da devam ederse ölçümlerinizi İSS'nize götürün.
