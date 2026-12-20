---
title: "Genel ve Özel IP Adresi: Aralarındaki Fark Nedir?"
seoTitle: "Genel ve Özel IP Adresi: Temel Farklar"
description: "Genel ve özel IP adresi nedir: her birinin anlamı, özel IP aralıkları, NAT'ın ikisini nasıl bağladığı ve Windows, Mac ve telefonlarda ikisini birden nasıl bulacağınız."
excerpt: "Modeminizin internetin gördüğü tek bir genel IP adresi vardır; evdeki her cihaz ise kendi özel IP adresini alır. İkisinin birlikte nasıl çalıştığını ve her birini nasıl bulacağınızı anlatıyoruz."
category: "Privacy & Security"
tags: ["ip adresi", "ağ", "gizlilik", "nat"]
keywords: ["genel ve özel ip adresi", "özel ip adresi nedir", "genel ip adresim nedir", "özel ip adresi aralıkları", "ip adresimi nasıl öğrenirim"]
date: "2026-11-06"
coverAlt: "İnternete bakan tek bir genel IP adresine sahip bir ev modemi ve yerel ağda özel IP adresleri olan birkaç cihazı gösteren diyagram"
faq:
  - q: "Genel IP adresi ile özel IP adresi arasındaki fark nedir?"
    a: "Genel IP adresi internet sağlayıcınız tarafından atanır ve bağlantınızı internette tanımlar. Özel IP adresi ise modeminiz tarafından ev ağınızdaki her cihaza atanır ve yalnızca o ağın içinde çalışır."
  - q: "Biri genel IP adresimden konumumu bulabilir mi?"
    a: "Genel IP adresi genellikle şehriniz veya bölgeniz gibi yaklaşık konumunuzu ve internet sağlayıcınızı ortaya koyar, ancak sokak adresinizi göstermez. IP adresini belirli bir müşteriyle yalnızca internet sağlayıcınız eşleştirebilir ve bunu genellikle yalnızca yasal bir süreç kapsamında yapar."
  - q: "192.168.1.1 genel mi yoksa özel bir IP adresi mi?"
    a: "192.168.1.1 özel bir IP adresidir. Ev modemlerinin varsayılan adresi olarak yaygın şekilde kullanılır ve internetten doğrudan erişilemez."
  - q: "Genel IP adresim neden değişiyor?"
    a: "Çoğu ev bağlantısı dinamik IP adresi kullanır; internet sağlayıcınız bu adresi modeminiz yeniden başladığında, kiralama süresi dolduğunda veya ağ yeniden yapılandırıldığında yeniden atayabilir. Sabit (statik) genel IP adresleri genellikle yalnızca kurumsal paketlerde veya ek ücret karşılığında sunulur."
  - q: "Tüm cihazlarım aynı genel IP adresini mi paylaşıyor?"
    a: "Evet, genellikle öyle. Modeminiz NAT kullanarak ev ağınızdaki tüm cihazların tek bir genel IPv4 adresini paylaşmasını sağlar; her cihaz ise ağ içinde kendi özel IP adresini korur."
---

**Genel IP adresi**, internetin geri kalanının bağlantınız için gördüğü adrestir; internet sağlayıcınız bunu modeminize atar. **Özel IP adresi** ise modeminizin evdeki her cihaza verdiği, 192.168.1.23 gibi, yalnızca yerel ağınızda çalışan dahili bir adrestir. Modeminiz bu ikisi arasında çeviri yaparak her telefonun, dizüstü bilgisayarın ve televizyonun tek bir genel adresi paylaşmasını sağlar.

**Öne çıkanlar**

- Genel IP adresleri dünya genelinde benzersizdir ve internetten erişilebilir; özel IP adresleri milyonlarca evde tekrar tekrar kullanılır ve internette yönlendirilemez.
- Özel IPv4 aralıkları 10.0.0.0/8, 172.16.0.0/12 ve 192.168.0.0/16'dır.
- Modeminizdeki NAT (Ağ Adresi Çevirisi), özel ağdaki cihazları tek bir genel IP üzerinden internete bağlar.
- Web siteleri genel IP adresinizi görür; bu adres tam adresinizi değil, internet sağlayıcınızı ve yaklaşık konumunuzu ortaya koyar.
- Genel IP adresinizi bir IP sorgulama aracıyla, özel IP adresinizi ise cihazınızın ağ ayarlarından bulabilirsiniz.

## Genel IP adresi nedir?

İnternette doğrudan iletişim kuran her cihazın, verilerin geri dönüş yolunu bulabilmesi için benzersiz bir adrese ihtiyacı vardır. İşte bu genel IP adresidir. Ev internetinde internet sağlayıcınız modeminize tek bir genel IPv4 adresi atar ve bu adres internette tüm hanenizi temsil eder.

Bir web sitesini açtığınızda sitenin sunucusu genel IP adresinizi görür. Sayfayı size geri göndermek için bu adresi kullanır; ayrıca bölgenizi tahmin etmek, yerelleştirilmiş içerik göstermek veya güvenlik kontrolleri uygulamak için de kullanabilir.

### Dinamik ve statik genel IP adresleri

Çoğu bireysel internet paketi **dinamik** genel IP adresi kullanır; bu adres modeminiz yeniden başladığında veya internet sağlayıcınız adresleri değiştirdiğinde değişebilir. Bu normaldir ve günlük kullanımı etkilemez. **Statik** (sabit) IP adresleri ise hep aynı kalır ve çoğunlukla sunucu barındıran, VPN ağ geçidi çalıştıran veya izin listesine eklenmesi gereken işletmeler tarafından kullanılır. İnternet sağlayıcıları bunun için genellikle ek ücret alır.

## Özel IP adresi nedir?

Evinizin içinde modeminiz küçük bir ağ yöneticisi gibi çalışır. **DHCP** kullanarak bağlanan her cihaza otomatik olarak bir özel IP adresi verir; bununla birlikte modemin kendi adresini (varsayılan ağ geçidi) ve DNS ayarlarını da iletir.

Bu özel adresler, internet standartlarında (RFC 1918) özellikle yerel ağlar için ayrılmış aralıklardan gelir. Genel internette hiçbir zaman yönlendirilmedikleri için aynı adresler dünyadaki her evde, ofiste ve kafede çakışma olmadan yeniden kullanılabilir.

### Özel IPv4 adres aralıkları

| Aralık | CIDR gösterimi | Adres sayısı | Genellikle nerede görülür |
|---|---|---|---|
| 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | Yaklaşık 16,8 milyon | Kurumsal ağlar, bazı internet sağlayıcısı modemleri ve mesh sistemler |
| 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | Yaklaşık 1 milyon | İş ağları, Docker ve sanal makineler |
| 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | Yaklaşık 65.000 | Çoğu ev modemi (192.168.0.x veya 192.168.1.x) |

Bilmeye değer birkaç özel aralık daha var. **169.254.x.x**, cihazınızın bir DHCP sunucusuna ulaşamadığında kendine verdiği yerel bağlantı (link-local) adresidir; bu genellikle cihazın WiFi'a bağlı olduğu ama aslında bir adres alamadığı anlamına gelir. **127.0.0.1** ise her zaman cihazın kendisini ifade eden "localhost" adresidir.

## Genel ve özel IP: Yan yana karşılaştırma

| Özellik | Genel IP | Özel IP |
|---|---|---|
| Atayan | İnternet servis sağlayıcınız | Modeminiz (DHCP aracılığıyla) |
| Kapsam | Küresel, internetten erişilebilir | Yalnızca yerel ağ |
| Benzersizlik | Herhangi bir anda dünya genelinde benzersiz | Sayısız ağda yeniden kullanılır |
| Kimler görür | Web siteleri, uygulamalar, oyun sunucuları, e-posta sunucuları | Aynı ağdaki cihazlar |
| Örnek | 203.0.113.45 | 192.168.1.23 |
| Ne zaman değişir | İnternet sağlayıcısı yeniden atadığında (dinamik) | Modem yeniden atadığında veya siz bir rezervasyon ayarladığınızda |
| Maliyet | Paketinize dahildir; statik IP ek ücretli olabilir | Ücretsiz |

## NAT, özel ve genel adresleri nasıl bağlar?

**Ağ Adresi Çevirisi (NAT)**, bir düzine cihazın tek bir genel IP adresini paylaşabilmesinin nedenidir. Dizüstü bilgisayarınız bir web sayfası istediğinde modem, bilgisayarın özel adresini genel IP adresiyle değiştirir, isteği hangi cihazın yaptığını not eder ve isteği dışarı gönderir. Yanıt geri geldiğinde modem tablosuna bakar ve yanıtı doğru cihaza iletir.

NAT büyük ölçüde, teorik sınırı yaklaşık 4,3 milyar olan IPv4 adreslerinin dünyada tükenmeye başlaması nedeniyle ortaya çıktı. Bir yan faydası da, istenmeyen gelen bağlantıların cihazlarınıza doğrudan ulaşamamasıdır; çünkü modem onları nereye göndereceğini bilmez. Bu bir güvenlik duvarının yerini tutmaz ama saldırıya açıklığı azaltır.

### NAT ne zaman sorun çıkarır?

NAT, gelen bağlantılara ihtiyaç duyan her şeyin önüne geçebilir: oyun sunucusu barındırmak, bazı eşler arası (peer-to-peer) oyunlar, evdeki bir kameraya uzaktan erişim veya kişisel bir web sitesi yayınlamak. Oyuncular bunu genellikle "Strict" (Katı) veya "Moderate" (Orta) NAT türü olarak görür. Çözümler arasında UPnP'yi etkinleştirmek, port yönlendirme ayarlamak veya modeminizin oyun ya da DMZ ayarlarını kullanmak yer alır. Çevrim içi eşleştirmede gecikme de yaşıyorsanız ping değerinizi kontrol etmek için [hız testi yapın](/tr) ve hedef değerler için [oyun için iyi bir ping kaç olmalı](/tr/blog/what-is-a-good-ping-for-gaming) yazımıza göz atın.

### Peki ya CGNAT?

Bazı internet sağlayıcıları, özellikle mobil, 5G ev interneti ve bazı uydu internet sağlayıcıları, **operatör düzeyinde NAT (CGNAT)** kullanır. Modeminiz başka bir paylaşımlı aralıktan (100.64.0.0/10) adres alır ve birçok müşteri tek bir genel IP adresini paylaşır. Modem ayarlarınızda görünen WAN adresi, bir genel IP sorgulamasında gösterilen adresle eşleşmiyorsa muhtemelen CGNAT arkasındasınız. Bu, internette gezinme ve video izleme için sorunsuz çalışır, ancak internet sağlayıcısının yardımı olmadan port yönlendirmeyi imkânsız hâle getirir.

## Genel ve özel IP adresinizi nasıl bulursunuz?

### Genel IP adresinizi bulun

En hızlı yol, web sitelerinin gördüğü genel adresi internet sağlayıcınız ve yaklaşık konumunuzla birlikte gösteren [IP adresim nedir](/tr/what-is-my-ip) sayfamızı ziyaret etmektir. Modeminizin yönetim panelinde de bu adres genellikle WAN veya İnternet IP'si olarak listelenir.

### Windows'ta özel IP adresinizi bulun

1. **Windows + R** tuşlarına basın, `cmd` yazın ve Enter'a basın.
2. `ipconfig` komutunu çalıştırın.
3. Etkin bağdaştırıcınızın (Wi-Fi veya Ethernet) altında **IPv4 Adresi** satırını bulun. **Varsayılan Ağ Geçidi**, modeminizin özel IP adresidir.

### macOS'te özel IP adresinizi bulun

1. **Sistem Ayarları** > **Ağ** bölümünü açın ve bağlantınızı seçin; IP adresi **Ayrıntılar** altında gösterilir.
2. Ya da Terminal'i açıp `ipconfig getifaddr en0` komutunu çalıştırın (çoğu Mac'te en0 WiFi'dır).

### iPhone ve Android'de özel IP adresinizi bulun

1. **iPhone:** Ayarlar > Wi-Fi > ağınızın yanındaki **(i)** simgesine dokunun ve **IP Adresi** satırını bulun.
2. **Android:** Ayarlar > Ağ ve internet > Wi-Fi > ağınıza dokunun ve **Gelişmiş** veya **Ağ ayrıntıları** bölümüne bakın. Menü adları üreticiye göre değişir.

## Gizlilik: Genel IP adresiniz neleri ortaya koyar?

Genel IP adresiniz bir ev adresi değildir, ama anonim de değildir. Yalnızca bir IP adresinden herkes genellikle şunları anlayabilir:

- İnternet sağlayıcınız.
- Yaklaşık konumunuz; çoğu zaman şehir veya bölge, bazen daha az kesin.
- Adresin bir ev ağına, bir veri merkezine, bir VPN'e veya bir mobil operatöre ait olup olmadığı.

IP adresini hesabınızla yalnızca internet sağlayıcınız eşleştirebilir ve bunu genellikle yalnızca yasal bir süreç kapsamında yapar. Yine de IP adresleri dolandırıcılık puanlaması, istek sınırlama ve coğrafi kısıtlamalar için kullanılır. [IP risk puanı](/tr/ip-risk-score) aracımız, bir adresin bu tür sistemler tarafından nasıl değerlendirilebileceğini gösterir. Bir VPN, genel IP adresinizi VPN sunucusunun adresiyle değiştirir; hız üzerindeki etkileri için [VPN interneti yavaşlatır mı](/tr/blog/does-a-vpn-slow-down-internet) yazımıza bakın.

Öte yandan özel IP adresleri web siteleri tarafından hiç görülmez ve birini paylaşmak (örneğin "dizüstü bilgisayarım 192.168.1.15") ağınızın dışındaki birine neredeyse hiçbir şey söylemez.

## IPv6 tabloyu değiştiriyor

**IPv6** ile o kadar çok adres var ki her cihaz kendi küresel olarak yönlendirilebilir adresine sahip olabilir; bu da NAT ihtiyacını azaltır. Çoğu IPv6 ev kurulumu, istenmeyen gelen trafiği engellemek için yine de modemin güvenlik duvarını kullanır. IPv6'nın da IPv4 özel adreslerine benzer bir rol üstlenen kendi yerel aralıkları vardır (fe80::/10 link-local ve fd00::/8 benzersiz yerel adresler gibi). Artık pek çok evde IPv4 ve IPv6 yan yana çalışıyor.

## Sonuç

Genel IP adresiniz, internet sağlayıcınız tarafından atanan ve hanenizin internetteki tek kimliğidir. Özel IP adresleriniz ise modeminizin her cihaza verdiği dahili etiketlerdir; NAT bu ikisini birbirine bağlar, böylece evdeki her şey tek bir bağlantıyı paylaşabilir.

İnternetin şu anda gördüğü adresi öğrenmek için [IP adresim nedir](/tr/what-is-my-ip) sayfasına göz atın. Oradayken bağlantınız yavaş geliyorsa, indirme, yükleme ve ping değerlerini bir dakikadan kısa sürede kontrol etmek için [ücretsiz hız testi yapın](/tr).
