---
title: "Oyun İçin İyi Ping Kaç Olmalı? Gecikme (Latency) Rehberi"
seoTitle: "Oyun İçin İyi Ping Kaç Olmalı? Gecikme Rehberi"
description: "Oyun için iyi ping kaç olmalı? Çoğu oyun için 50 ms'nin altı harikadır, rekabetçi FPS oyunları için ise 20 ms'nin altı idealdir. Pinginizi nasıl test edip düşüreceğinizi öğrenin."
excerpt: "Çevrim içi oyunlarda ping, ham hızdan daha önemlidir. Her oyun türü için iyi gecikmenin ne olduğunu, pingin neden sıçradığını ve onu düşürmenin pratik yollarını anlatıyoruz."
category: "Gaming & Latency"
tags: ["ping", "gecikme", "oyun", "jitter"]
keywords: ["oyun için iyi ping kaç", "iyi ping kaç olmalı", "ping nasıl düşürülür", "ping ve gecikme farkı", "yüksek ping sorunu çözümü"]
date: "2026-11-06"
rank: 18
coverAlt: "Kulaklık ve ekranında milisaniye cinsinden oyun içi ping göstergesi bulunan monitörden oluşan oyun düzeneği, oyun için iyi pingi anlatan görsel"
faq:
  - q: "100 ms ping oyun için iyi mi?"
    a: "100 ms, sıradan ve sıra tabanlı oyunlarda oynanabilir bir değerdir, ancak isabetlerin gecikmeli işlendiği ve geri sekme (rubber-banding) yaşandığı hızlı nişancı ve dövüş oyunlarında fark edilir. Rekabetçi oyunlar için 50 ms'nin altını hedefleyin."
  - q: "20 ms ping iyi mi?"
    a: "Evet. 20 ms civarı veya daha düşük bir ping, rekabetçi birinci şahıs nişancı oyunları da dahil olmak üzere her çevrim içi oyun için mükemmeldir."
  - q: "Daha hızlı internet pingi düşürür mü?"
    a: "Doğrudan düşürmez. Ping büyük ölçüde sunucuya olan mesafeye, yönlendirmeye ve ağ yoğunluğuna bağlıdır. Daha hızlı bir paket ancak evinizdeki diğer trafik bağlantınızı tamamen dolduruyorsa işe yarar."
  - q: "Ping ile gecikme (latency) arasındaki fark nedir?"
    a: "Gecikme, verilerin ağ üzerinden iletilmesi sırasında oluşan bekleme süresidir. Ping ise çoğu kişinin bunu ölçmek için kullandığı araç ve değerdir; genellikle milisaniye cinsinden gidiş-dönüş süresini ifade eder."
  - q: "Hızım iyi olduğu hâlde pingim neden yüksek?"
    a: "Yaygın nedenler arasında uzaktaki bir oyun sunucusu, WiFi paraziti, yükleme veya indirme yapan diğer cihazlar, modemdeki bufferbloat veya bir VPN yer alır. Başka hiçbir şey çalışmıyorken Ethernet üzerinden test yapmak nedeni ayırt etmenize yardımcı olur."
---

Oyun için iyi bir ping genellikle **50 milisaniyenin (ms) altıdır**. 20 ms'nin altı mükemmeldir ve rekabetçi nişancı ile dövüş oyunları için idealdir; 50 ile 100 ms arası çoğu oyun için oynanabilir ama hızlı aksiyonda fark edilir; sürekli olarak 100 ila 150 ms'nin üzerindeki her değer ise gözle görülür gecikmeye (lag) yol açma eğilimindedir. Sayının kendisi kadar önemli olan bir diğer şey de **kararlılıktır**: Sabit 40 ms, çoğu zaman 15 ile 120 arasında zıplayan bir pingden daha iyi hissettirir.

**Kısa cevap**

- **0–20 ms:** Mükemmel, rekabetçi seviye.
- **20–50 ms:** Tüm oyun türleri için çok iyi.
- **50–100 ms:** Sıradan oyunlar için yeterli; hızlı oyunlarda hafif gecikme.
- **100–150 ms:** Nişancı ve dövüş oyunlarında belirgin gecikme.
- **150 ms ve üzeri:** Gerçek zamanlı oyunlarda can sıkıcı; sıra tabanlı oyunlarda sorun değil.

## Ping tam olarak nedir?

**Ping**, küçük bir veri paketinin cihazınızdan bir sunucuya gidip geri dönmesi için geçen süredir ve milisaniye cinsinden ölçülür. Oyunda bu, bir tuşa basmanız ile sunucunun bunu kaydetmesi arasındaki gecikme ve sonucun ekranınıza geri gelmesi için geçen süredir.

Bu kelime, test paketleri gönderip gidiş-dönüş süresini bildiren `ping` adlı ağ aracından gelir. **Gecikme (latency)** ise ağdaki beklemeyi ifade eden daha geniş bir terimdir; günlük kullanımda ikisi aynı şeymiş gibi kullanılır.

Ping, bant genişliğinden farklıdır. İndirme hızı, bağlantınızın saniyede ne kadar veri taşıyabileceğini söyler; ping ise her bir parçanın ne kadar çabuk ulaştığını. Çevrim içi oyunlar küçük ve sık güncellemeler gönderir; bu yüzden çok az bant genişliğine ihtiyaç duyarlar (oyun sırasında çoğu zaman 1 Mbps'nin çok altında), ama gecikmeye karşı çok hassastırlar.

## Oyun türüne göre iyi ping

Farklı türler gecikmeyi farklı ölçülerde tolere eder. Aşağıdaki aralıklar kesin kurallar değil, genel yol göstericilerdir.

| Oyun türü | Örnekler | Harika | Kabul edilebilir | Sorun başlar |
|---|---|---|---|---|
| Rekabetçi FPS | Valorant, Counter-Strike 2, Call of Duty | 20 ms altı | 20–60 ms | 80 ms+ |
| Dövüş oyunları | Street Fighter 6, Tekken 8 | 30 ms altı | 30–70 ms | 90 ms+ |
| Battle royale | Fortnite, Apex Legends, Warzone | 30 ms altı | 30–80 ms | 100 ms+ |
| MOBA | League of Legends, Dota 2 | 40 ms altı | 40–90 ms | 120 ms+ |
| MMO | World of Warcraft, Final Fantasy XIV | 60 ms altı | 60–120 ms | 150 ms+ |
| Spor ve yarış | EA Sports FC, Rocket League | 30 ms altı | 30–80 ms | 100 ms+ |
| Sıra tabanlı ve strateji | Hearthstone, Civilization | 100 ms altı | 100–200 ms | 250 ms+ |
| Bulut oyun | GeForce NOW, Xbox Cloud Gaming | 20 ms altı | 20–40 ms | 60 ms+ |

Bulut oyun özel bir durumdur: Oyunun kendisi uzaktaki bir sunucuda çalışıp görüntüyü size aktardığı için gecikme yalnızca çevrim içi etkileşimleri değil, her girdiyi etkiler. Ayrıca sağlam bir bant genişliği de gerektirir; 1080p için genellikle 15 Mbps veya üzeri, 4K için daha fazlası.

## Jitter ve paket kaybı da önemli

Ping tablonun yalnızca bir parçasıdır. "Pingim iyi ama oyun kötü hissettiriyor" şikâyetlerinin çoğunu iki ölçüm daha açıklar.

### Jitter

**Jitter**, pinginizin bir paketten diğerine ne kadar değiştiğidir. Ping 20 ile 90 ms arasında gidip geliyorsa oyun sürekli düzeltme yapmak zorunda kalır; bu da takılmalara ve geri sekmeye (rubber-banding) yol açar. Oyun için yaklaşık 10 ms'nin altındaki jitter iyidir, 30 ms'nin altı ise genellikle tolere edilebilir.

### Paket kaybı

**Paket kaybı**, verilerin hiç ulaşmaması durumunda yaşanır. Yüzde 1 ila 2'lik bir kayıp bile ıskalanan atışlara, ışınlanıyormuş gibi görünen oyunculara ve sesli sohbette kesintilere neden olabilir. İdeal olarak sıfır olmalıdır. [Jitter ve paket kaybı](/tr/blog/what-is-jitter-and-packet-loss) rehberimiz ikisini nasıl test edip düzelteceğinizi anlatıyor.

## Pinginizi nasıl test edersiniz?

Gecikmeyi birkaç yolla kontrol edebilirsiniz ve her biri size biraz farklı bir şey söyler.

1. **Tarayıcı tabanlı bir ping testi kullanın.** Yakındaki bir sunucuya olan gecikmeyi ve jitter'ı görmek için [ping testimizi](/tr/tools/ping-test) çalıştırın. Bağlantınızın temel kalitesi hakkında hızlı bir fikir verir.
2. **Oyun içi göstergeyi kontrol edin.** Çoğu rekabetçi oyun, ekranda ping veya "ağ istatistiklerini" gösterebilir. Bu, oyunun gerçek sunucusuna olan gecikmeyi gösterir; oyun sırasında önemli olan da budur.
3. **Komut satırını kullanın.** Windows'ta Komut İstemi'ni açıp `ping -n 20 8.8.8.8` yazın. macOS'te Terminal'i açıp `ping -c 20 8.8.8.8` yazın. Ortalamaya ve tek tek sürelerin ne kadar değiştiğine bakın.
4. **Yük altında test edin.** Biri video izlerken veya bir şey indirirken ping testi yapın. Ping sert biçimde yükseliyorsa büyük olasılıkla bufferbloat sorunu yaşıyorsunuz.

En güvenilir sonuçlar için diğer cihazlar boştayken Ethernet üzerinden test edin, ardından WiFi ile karşılaştırın.

## Yüksek pinge ne sebep olur?

Yüksek veya kararsız ping genellikle şu kaynaklardan birinden gelir:

- **Sunucuya olan mesafe.** Veriler hızlı hareket eder ama anında değil. Başka bir kıtadaki sunucuda oynamak büyük ve kaçınılmaz bir gecikme ekler; yalnızca Atlantik ötesi rotalar bile genellikle 70 ms veya daha fazlasını ekler.
- **WiFi.** Kablosuz bağlantılar en iyi durumda birkaç milisaniye, sinyal zayıf veya kanal kalabalık olduğunda ise çok daha fazlasını ekler. Ayrıca jitter'ı da artırır.
- **Evdeki trafik.** Büyük bir indirme, bulut yedeklemesi veya 4K yayın bağlantınızı doldurup oyun paketlerinin sırada beklemesine neden olabilir.
- **Bufferbloat.** Modem ve yönlendiricilerdeki aşırı büyük arabellekler, hat meşgulken paketleri gereğinden uzun tutar ve yük altında pingi şişirir. Daha ayrıntılı bilgi için [bufferbloat nedir](/tr/blog/what-is-bufferbloat) yazımıza bakın.
- **Bağlantı türü.** En düşük gecikme genellikle fiberdedir; onu kablo internet, ardından DSL ve 5G ev interneti izler. Yer sabit uydular çok yüksek gecikmeye sahiptir (çoğu zaman 500 ms veya daha fazla); alçak yörünge uydu hizmetleri ise çok daha düşük ama daha değişken gecikme sunar.
- **Yönlendirme ve yoğunluk.** Bazen sağlayıcınızın oyun sunucusuna giden yolu dolambaçlıdır veya yoğun saatlerde tıkanır.
- **VPN'ler.** VPN ek bir durak ekler. Sağlayıcınızın yönlendirmesi kötüyse bazen yardımcı olur, ama genellikle pingi artırır.

## Ping nasıl düşürülür: Pratik çözümler

Bunları kabaca sırasıyla deneyin; ilk adımlar ücretsizdir ve çoğu zaman en büyük farkı yaratır.

1. **Ethernet'e geçin.** Kablolu bağlantı, ping ve jitter'ı düşürmenin en güvenilir yoludur. Kablo çekmek pratik değilse powerline adaptörler veya kablolu mesh backhaul alternatif olabilir. [Ethernet mi WiFi mı](/tr/blog/ethernet-vs-wifi) karşılaştırmamız seçenekleri ele alıyor.
2. **En yakın sunucuyu veya bölgeyi seçin.** "Otomatik" seçenek sizi sürekli uzak sunuculara yerleştiriyorsa, eşleştirme ayarlarında kendi bölgenizi seçin.
3. **Arka plan trafiğini durdurun.** Oynarken oyun cihazınızdaki ve evdeki diğer cihazlardaki indirmeleri, güncellemeleri ve bulut senkronizasyonunu duraklatın.
4. **Kablosuz bağlanmak zorundaysanız 5 GHz veya 6 GHz WiFi kullanın.** Bu bantlar daha az kalabalıktır ve kısa mesafede genellikle 2.4 GHz'den daha düşük gecikme sunar.
5. **Modeminizde QoS veya SQM'yi etkinleştirin.** Hizmet Kalitesi (QoS) ayarları oyun trafiğine öncelik verebilir; destekleniyorsa Akıllı Kuyruk Yönetimi (SQM) bufferbloat'a karşı özellikle etkilidir.
6. **Modeminizi yeniden başlatın ve yazılımını güncelleyin.** Bu, aksaklıkları giderir ve kararlılığı artırabilir.
7. **Yüksek bant genişliği kullanan uygulamaları kapatın.** Yayın uygulamaları, video oynayan tarayıcı sekmeleri ve arka planda güncelleme yapan oyun başlatıcıları toplamda ciddi yük oluşturur.
8. **Kalıcı sıçramalar için sağlayıcınızla iletişime geçin.** Yakındaki sunuculara kablolu ping sürekli yüksekse veya belirli saatlerde sıçrıyorsa, sağlayıcınızın düzeltmesi gereken bir yönlendirme veya hat sorunu olabilir.

Bir şeyi değiştirmeden önce nerede olduğunuzu görmek mi istiyorsunuz? İndirme, yükleme, ping ve jitter değerlerini tek seferde görmek için [bağlantınızı şimdi test edin](/tr).

## İnternet hızı pingi etkiler mi?

Yalnızca dolaylı olarak. 300 Mbps'den 1 Gbps'ye geçmek, bir oyun sunucusuna olan pinginizi düşürmez; bu alt sınırı mesafe ve yönlendirme belirler. Ancak haneniz bağlantıyı düzenli olarak sonuna kadar kullanıyorsa, daha hızlı bir paket daha fazla pay bırakır ve oyun trafiği indirmelerin arkasında sıkışıp kalmaz.

Yükleme hızı, pek çok oyuncunun sandığından daha önemlidir. Girdileriniz yukarı yönde iletilir; yükleme hızı düşük bir pakette biri büyük dosyalar yüklüyor veya yayın yapıyorsa pinginiz sert biçimde yükselebilir. [Yükleme hızınızı](/tr/tools/upload-speed-test) kontrol etmek bu tür bir darboğazı ortaya çıkarabilir.

## Sonuç

Çoğu oyuncu için 50 ms'nin altında kararlı bir ping iyi bir hedeftir; rekabetçi oyunlar için ise 20 ms'nin altı idealdir. Tutarlılık ortalama kadar önemlidir; bu yüzden jitter ve paket kaybını da takip edin.

En etkili çözümler basittir: Kablolu oynayın, yakın bir sunucu seçin ve oyun sırasında diğer trafiği sessiz tutun. Değişikliklerden önce ve sonra bir referans değer almak için [ücretsiz hız ve ping testi yapın](/tr) ve değerlerinizin nasıl iyileştiğini takip edin.
