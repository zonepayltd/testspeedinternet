---
title: "DNS Değiştirmek İnterneti Hızlandırır mı? Nasıl Yapılır?"
seoTitle: "DNS Değiştirmek İnterneti Hızlandırır mı? Adım Adım Rehber"
description: "DNS değiştirmek interneti hızlandırır mı? DNS'in gerçekte neyi etkilediğini, değiştirmenin ne zaman işe yaradığını ve Windows, Mac, telefon ve modemlerde DNS'in nasıl değiştirileceğini öğrenin."
excerpt: "DNS değiştirmek indirme hızınızı artırmaz, ancak web sitelerinin daha hızlı yüklenmeye başlamasını sağlayabilir ve gizlilik özellikleri ekleyebilir. Ne bekleyebileceğinizi ve nasıl güvenle değiştireceğinizi açıklıyoruz."
category: "Troubleshooting"
tags: ["dns", "gezinme hızı", "modem ayarları", "sorun giderme"]
keywords: ["dns değiştirme", "dns değiştirmek interneti hızlandırır mı", "en iyi dns sunucusu", "windows dns değiştirme", "mac dns değiştirme", "en hızlı dns sunucusu"]
date: "2026-11-06"
coverAlt: "Bir bilgisayarın DNS sunucusuna sorgu gönderdiğini ve sunucunun web sitesinin IP adresini döndürdüğünü gösteren, DNS'in gezinme hızını nasıl etkilediğini anlatan illüstrasyon"
faq:
  - q: "DNS değiştirmek internet hızını artırır mı?"
    a: "DNS değiştirmek indirme veya yükleme hızınızı artırmaz. Mevcut DNS sunucunuz yavaş veya güvenilmezse, bir web sitesinin yüklenmeye başlamasından önceki gecikmeyi azaltabilir; bu da gezinmenin daha akıcı hissettirmesini sağlar."
  - q: "En hızlı DNS sunucusu hangisi?"
    a: "Herkes için tek bir en hızlı DNS yoktur, çünkü hız, sağlayıcının sunucularının size ne kadar yakın olduğuna bağlıdır. Cloudflare (1.1.1.1), Google (8.8.8.8) ve Quad9 (9.9.9.9) popüler ve yaygın olarak erişilebilen seçeneklerdir; kendi konumunuzdan birkaçını test edin."
  - q: "DNS sunucumu değiştirmek güvenli mi?"
    a: "Evet, güvenilir bir sağlayıcı kullandığınız sürece. DNS sağlayıcınız hangi alan adlarını sorguladığınızı görebilir, bu nedenle açık bir gizlilik politikası olanı seçin. DNS değişikliği, otomatik ayarlara geri dönerek kolayca geri alınabilir."
  - q: "DNS değiştirmek oyunlarda ping'i düşürür mü?"
    a: "Hayır. Oyundaki ping, DNS'e değil oyun sunucusuna giden ağ yoluna bağlıdır. DNS yalnızca sunucunun adresini bulmak için kullanılır ve bu genellikle bağlandığınızda bir kez gerçekleşir."
  - q: "DNS'i modemde mi yoksa her cihazda ayrı ayrı mı değiştirmeliyim?"
    a: "DNS'i modemde değiştirmek, ayarı ağınızdaki tüm cihazlara aynı anda uygular; bu da bir hane için en basit seçenektir. Cihaz bazında değiştirmek ise yalnızca tek bir bilgisayarda istediğinizde veya modem ayarlarına erişemediğinizde kullanışlıdır."
---

DNS sunucunuzu değiştirmek **indirme veya yükleme hızınızı artırmaz**, ancak mevcut DNS'iniz yavaşsa web sitelerinin daha hızlı yüklenmeye başlamasını sağlayabilir ve kötü amaçlı yazılım engelleme gibi kullanışlı özellikler ekleyebilir. DNS yalnızca example.com gibi bir adı IP adresine dönüştüren sorguyu üstlenir. Bu sorgu tamamlandıktan sonra hızınız DNS sağlayıcınıza değil, bağlantınıza bağlıdır.

**Hızlı cevap**

- DNS, bir bağlantının ne kadar hızlı başladığını etkiler; sonrasında verinin ne kadar hızlı aktığını değil.
- Değiştirmek en çok, internet sağlayıcınızın DNS'i yavaş, güvenilmez olduğunda veya zaman zaman siteleri çözümleyemediğinde işe yarar.
- Popüler genel DNS çözümleyicileri arasında Cloudflare (1.1.1.1), Google Public DNS (8.8.8.8) ve Quad9 (9.9.9.9) bulunur.
- DNS'i modeminizde değiştirmek tüm cihazları kapsar; tek bir cihazda değiştirmek yaklaşık bir dakika sürer.
- DNS oyun ping'ini düşürmez veya arabelleğe alma sorununu çözmez.

## DNS aslında ne yapar?

**Alan Adı Sistemi (DNS)** genellikle internetin telefon rehberi olarak tanımlanır. Bilgisayarlar IP adresleri (örneğin 93.184.215.14) kullanarak bağlanır, ancak insanlar adlar yazar. Bir web sitesini ziyaret ettiğinizde, cihazınız bir DNS çözümleyicisine "Bu adın IP adresi nedir?" diye sorar. Çözümleyici cevabı bulup geri gönderir ve tarayıcınız ancak bundan sonra bağlanabilir.

Varsayılan olarak modeminiz, cihazlarınıza internet sağlayıcınızın DNS sunucularını atar. Pek çok kişi bunu hiç değiştirmez ve çoğu için gayet iyi çalışır.

### Sorgular neden genellikle zaten hızlıdır?

DNS yanıtları **önbelleğe alınır**. Tarayıcınız, işletim sisteminiz, modeminiz ve çözümleyici, son yanıtları web sitesi sahibinin belirlediği bir süre boyunca hatırlar. Bu nedenle popüler bir siteyi yeniden ziyaret ettiğinizde çoğu zaman hiç ağ sorgusu yapılmaz. Yakındaki bir çözümleyiciye yapılan yeni bir sorgu genellikle 10–50 ms civarında sürerken, yavaş veya uzak bir çözümleyici 100 ms ya da daha fazla sürebilir.

Tek bir web sayfası birçok farklı alan adı için sorgu içerebilir (sitenin kendisi, görsel sunucuları, yazı tipleri, analiz araçları, reklamlar); bu yüzden yavaş bir çözümleyici, sayfalar görünmeden önce fark edilir bir duraksamaya yol açabilir.

## DNS değiştirmek ne zaman işe yarar (ve ne zaman yaramaz)?

| Durum | DNS değiştirmek işe yarar mı? |
|---|---|
| Web sitelerinin *yüklenmeye başlaması* bir-iki saniye sürüyor, sonra hızlı yükleniyor | Büyük olasılıkla evet |
| Bazı siteler zaman zaman "DNS sunucusu yanıt vermiyor" veya "sunucu bulunamadı" hatası veriyor | Büyük olasılıkla evet |
| Kötü amaçlı yazılım veya kimlik avı alan adlarının otomatik olarak engellenmesini istiyorsunuz | Evet, filtreleme yapan bir çözümleyiciyle |
| Gizlilik için şifreli DNS (DNS over HTTPS veya TLS) istiyorsunuz | Evet, bunu destekleyen bir sağlayıcıyla |
| Hız testiniz düşük indirme veya yükleme gösteriyor | Hayır |
| Videolar arabelleğe alınıyor veya indirmeler yavaş | Hayır |
| Oyun ping'i yüksek veya ani sıçramalar yapıyor | Hayır |
| Wi-Fi belirli odalarda kopuyor | Hayır |

Sorununuz bu tablonun alt yarısındaysa, işe bağlantınızın kendisinden başlayın. İndirme, yükleme ve ping değerlerini kontrol etmek için [ücretsiz bir hız testi yapın](/tr), ardından [internetim neden bu kadar yavaş](/tr/blog/why-is-my-internet-so-slow) veya [arabelleğe alma sorunu nasıl çözülür](/tr/blog/how-to-stop-buffering) rehberlerimizi inceleyin.

## Popüler genel DNS sunucularının karşılaştırması

Bunlar iyi bilinen, ücretsiz genel çözümleyicilerdir. Her biri yedeklilik için birincil ve ikincil adresler yayınlar.

| Sağlayıcı | IPv4 adresleri | Öne çıkan özellikler |
|---|---|---|
| Cloudflare | 1.1.1.1 ve 1.0.0.1 | Hız ve gizliliğe odaklı; filtreli varyantları mevcut (1.1.1.2 kötü amaçlı yazılımları engeller) |
| Google Public DNS | 8.8.8.8 ve 8.8.4.4 | Geniş küresel ağ, çok güvenilir |
| Quad9 | 9.9.9.9 ve 149.112.112.112 | Bilinen kötü amaçlı alan adlarını varsayılan olarak engeller; kâr amacı gütmez |
| OpenDNS (Cisco) | 208.67.222.222 ve 208.67.220.220 | İsteğe bağlı içerik filtreleme, aile dostu seçenekler |

Hangisinin en hızlı olduğu konuma, hatta günün saatine göre değişir; çünkü bu, her sağlayıcının en yakın sunucusunun size ne kadar yakın olduğuna ve internet sağlayıcınızın ona ne kadar iyi bağlandığına bağlıdır. İnternet sağlayıcınızın kendi DNS'i, sırf aynı ağda olduğu için bazen en hızlısı olabilir. Kesin olarak bilmenin tek güvenilir yolu test etmektir.

### DNS yanıt süreleri nasıl karşılaştırılır?

1. Windows'ta Komut İstemi'ni, macOS'ta Terminal'i açın.
2. `nslookup example.com 1.1.1.1` komutunu çalıştırın, ardından `8.8.8.8` ve `9.9.9.9` ile tekrarlayın. Bu, her çözümleyicinin yanıt verdiğini doğrular.
3. macOS veya Linux'ta `dig example.com @1.1.1.1` komutunu çalıştırın ve "Query time" satırına bakın. Her çözümleyici için tekrarlayın ve önbelleğe alınmış sonuçlardan kaçınmak için yakın zamanda ziyaret etmediğiniz bir alan adı kullanın.
4. Her testi birkaç kez çalıştırın ve tek bir sonucu değil, tipik süreleri karşılaştırın.

Daha kapsamlı bir karşılaştırma isterseniz, ücretsiz kıyaslama araçları bunu birçok çözümleyici için otomatik olarak yapabilir.

## Windows'ta DNS nasıl değiştirilir?

Windows 11'de:

1. **Ayarlar** > **Ağ ve internet** bölümünü açın.
2. **Wi-Fi**'yi (veya **Ethernet**'i) seçin, ardından bağlantınıza veya **Donanım özellikleri**'ne tıklayın.
3. **DNS sunucusu ataması**'nın yanındaki **Düzenle**'ye tıklayın ve **El ile**'yi seçin.
4. **IPv4**'ü açın ve tercih edilen ile alternatif DNS'i girin (örneğin 1.1.1.1 ve 1.0.0.1).
5. Seçtiğiniz sağlayıcı için seçenek görünüyorsa isteğe bağlı olarak **HTTPS üzerinden DNS**'i Açık olarak ayarlayın.
6. **Kaydet**'e tıklayın, ardından eski önbellek kayıtlarını temizlemek için Komut İstemi'nde `ipconfig /flushdns` komutunu çalıştırın.

Windows 10'da **Denetim Masası** > **Ağ ve Paylaşım Merkezi** > **Bağdaştırıcı ayarlarını değiştirin** yolunu izleyin, bağlantınıza sağ tıklayıp **Özellikler**'i seçin, **İnternet Protokolü Sürüm 4 (TCP/IPv4)**'ü seçin ve adresleri "Aşağıdaki DNS sunucu adreslerini kullan" bölümüne girin.

## Mac, iPhone ve Android'de DNS nasıl değiştirilir?

### macOS

1. **Sistem Ayarları** > **Ağ** bölümünü açın.
2. Etkin bağlantınızı (Wi-Fi veya Ethernet) seçin ve **Ayrıntılar**'a tıklayın.
3. **DNS**'i seçin, **+**'ya tıklayın ve tercih ettiğiniz sunucuları ekleyin. İsterseniz eskileri **–** ile kaldırın.
4. **Tamam**'a tıklayın. Önbelleği temizlemek için Terminal'de `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` komutunu çalıştırın.

### iPhone ve iPad

1. **Ayarlar** > **Wi-Fi**'ye gidin ve ağınızın yanındaki **(i)** simgesine dokunun.
2. **DNS'i Yapılandır**'a dokunun, **El ile**'yi seçin ve sunucularınızı ekleyin.
3. **Kaydet**'e dokunun. Bu ayar yalnızca o Wi-Fi ağı için geçerlidir.

### Android

1. **Ayarlar** > **Ağ ve internet** (veya **Bağlantılar**) > **Özel DNS** bölümüne gidin.
2. **Özel DNS sağlayıcı ana makine adı**'nı seçin ve sağlayıcının ana makine adını girin; örneğin Cloudflare için `one.one.one.one` veya Google için `dns.google`.
3. Kaydedin. Bu, hem Wi-Fi'de hem de mobil veride TLS üzerinden şifreli DNS kullanır. Menü adları üreticiye göre değişir.

## Modeminizde DNS nasıl değiştirilir?

DNS'i modemde değiştirmek, ayarı TV'ler ve konsollar dahil otomatik ayarları kullanan her cihaza uygular.

1. Modeminizin adresini bulun (genellikle 192.168.0.1 veya 192.168.1.1; Windows'ta `ipconfig` komutunu çalıştırın ve "Varsayılan Ağ Geçidi" satırına bakın).
2. Bu adresi bir tarayıcıda açıp giriş yapın veya modeminizin uygulamasını kullanın.
3. Genellikle **İnternet**, **WAN** veya **DHCP** ayarları altında yer alan **DNS** bölümünü arayın.
4. Otomatik DNS'i seçtiğiniz birincil ve ikincil sunucularla değiştirin.
5. Kaydedin, ardından değişikliği algılamaları için cihazları yeniden başlatın veya Wi-Fi'ye yeniden bağlayın.

İnternet sağlayıcısının verdiği bazı modemler DNS ayarlarını kilitler. Bu durumda değişikliği tek tek cihazlarda yapın.

## Gizlilik ve güvenlik konuları

DNS çözümleyicinizi işleten kişi veya kurum, cihazlarınızın hangi alan adlarını sorguladığını görebilir. İnternet sağlayıcınızdan genel bir sağlayıcıya geçmek bu görünürlüğü ortadan kaldırmaz, yalnızca başka bir yere taşır; bu nedenle sağlayıcının gizlilik politikasını okuyun. Şifreli DNS (DNS over HTTPS veya DNS over TLS), ağ yolu üzerindeki başkalarının sorgularınızı okumasını veya değiştirmesini engeller; bu özellikle halka açık Wi-Fi ağlarında kullanışlıdır.

Bazı iş yerlerinin, okulların ve ebeveyn denetimi kurulumlarının belirli DNS ayarlarına dayandığını unutmayın. Yönetilen bir cihazda DNS'i değiştirmek dahili siteleri bozabilir veya kurallara aykırı olabilir. VPN kullanıyorsanız, VPN genellikle kendi DNS'ini sağlar; [VPN interneti yavaşlatır mı](/tr/blog/does-a-vpn-slow-down-internet) yazımıza göz atın. Trafiğinizin hangi genel IP adresinden göründüğünü [IP adresim nedir](/tr/what-is-my-ip) aracımızla kontrol edebilirsiniz.

## Sonuç

DNS değiştirmek; gezinmeyi daha akıcı hissettirebilen ve güvenlik filtresi ekleyebilen hızlı, ücretsiz ve geri alınabilir bir ayardır, ancak Mbps değerinizi artırmaz veya oyun ping'inizi düşürmez. Sayfalar yüklenmeden önce duraksıyorsa veya internet sağlayıcınızın DNS'i güvenilmezse denemeye değer.

DNS'i değiştirdikten sonra internetiniz hâlâ yavaş geliyorsa, sorunun kaynağı başka bir yerdedir. İndirme, yükleme ve gecikme değerlerinizin ödediğiniz pakete uyup uymadığını görmek için [internet hızınızı test edin](/tr).
