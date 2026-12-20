---
title: "Öffentliche und private IP-Adresse: Was ist der Unterschied?"
seoTitle: "Öffentliche vs. private IP-Adresse: Die Unterschiede erklärt"
description: "Öffentliche und private IP-Adresse einfach erklärt: was beide sind, die privaten IP-Bereiche, wie NAT sie verbindet und wie Sie beide unter Windows, Mac und auf dem Smartphone finden."
excerpt: "Ihr Router hat eine öffentliche IP-Adresse, die das Internet sieht, während jedes Gerät zu Hause seine eigene private IP erhält. So arbeiten beide zusammen und so finden Sie jede davon."
category: "Privacy & Security"
tags: ["IP-Adresse", "Netzwerk", "Datenschutz", "NAT"]
keywords: ["öffentliche und private ip", "was ist eine private ip adresse", "wie ist meine öffentliche ip", "private ip adressbereiche", "eigene ip adresse herausfinden"]
date: "2026-11-06"
coverAlt: "Diagramm eines Heimrouters mit einer öffentlichen IP-Adresse zum Internet hin und mehreren Geräten mit privaten IP-Adressen im lokalen Netzwerk"
faq:
  - q: "Was ist der Unterschied zwischen einer öffentlichen und einer privaten IP-Adresse?"
    a: "Eine öffentliche IP-Adresse wird von Ihrem Internetanbieter vergeben und identifiziert Ihren Anschluss im Internet. Eine private IP-Adresse vergibt Ihr Router an jedes Gerät in Ihrem Heimnetz, und sie funktioniert nur innerhalb dieses Netzwerks."
  - q: "Kann jemand anhand meiner öffentlichen IP meinen Standort herausfinden?"
    a: "Eine öffentliche IP verrät in der Regel Ihren ungefähren Standort, etwa Stadt oder Region, sowie Ihren Internetanbieter, nicht aber Ihre Wohnadresse. Nur Ihr Anbieter kann die IP einem bestimmten Kunden zuordnen, und das tut er im Allgemeinen nur auf rechtliche Anordnung."
  - q: "Ist 192.168.1.1 eine öffentliche oder private IP?"
    a: "192.168.1.1 ist eine private IP-Adresse. Sie wird häufig als Standardadresse von Heimroutern verwendet und ist aus dem Internet nicht direkt erreichbar."
  - q: "Warum ändert sich meine öffentliche IP-Adresse?"
    a: "Die meisten Privatanschlüsse nutzen dynamische IP-Adressen, die Ihr Anbieter neu vergeben kann, wenn Ihr Router neu startet, eine Zuweisung abläuft oder das Netz umkonfiguriert wird. Statische öffentliche IPs gibt es meist nur bei Business-Tarifen oder gegen Aufpreis."
  - q: "Teilen sich alle meine Geräte dieselbe öffentliche IP?"
    a: "Ja, in der Regel. Ihr Router nutzt NAT, damit alle Geräte in Ihrem Heimnetz eine öffentliche IPv4-Adresse gemeinsam nutzen können, während jedes Gerät intern seine eigene private IP behält."
---

Eine **öffentliche IP-Adresse** ist die Adresse, unter der der Rest des Internets Ihren Anschluss sieht; Ihr Internetanbieter weist sie Ihrem Router zu. Eine **private IP-Adresse** ist eine interne Adresse, die Ihr Router jedem Gerät zu Hause gibt, etwa 192.168.1.23, und die nur in Ihrem lokalen Netzwerk funktioniert. Ihr Router übersetzt zwischen beiden, sodass sich alle Smartphones, Laptops und Fernseher eine einzige öffentliche Adresse teilen können.

**Das Wichtigste in Kürze**

- Öffentliche IPs sind weltweit eindeutig und im Internet erreichbar; private IPs werden in Millionen Haushalten wiederverwendet und sind im Internet nicht routbar.
- Die privaten IPv4-Bereiche sind 10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16.
- NAT (Network Address Translation) auf Ihrem Router verbindet private Geräte über eine öffentliche IP mit dem Internet.
- Websites sehen Ihre öffentliche IP, die Ihren Anbieter und Ihren ungefähren Standort verrät, nicht aber Ihre genaue Adresse.
- Ihre öffentliche IP finden Sie mit einem IP-Abfrage-Tool, Ihre private IP in den Netzwerkeinstellungen Ihres Geräts.

## Was ist eine öffentliche IP-Adresse?

Jedes Gerät, das direkt im Internet kommuniziert, braucht eine eindeutige Adresse, damit Daten ihren Weg zurück finden. Das ist die öffentliche IP. Beim Internetanschluss zu Hause weist Ihr Anbieter Ihrem Router (oder Modem) eine öffentliche IPv4-Adresse zu, und diese Adresse repräsentiert Ihren gesamten Haushalt im Netz.

Wenn Sie eine Website aufrufen, sieht deren Server Ihre öffentliche IP. Er nutzt diese Adresse, um die Seite zurückzuschicken, und kann damit außerdem Ihre Region schätzen, lokalisierte Inhalte anzeigen oder Sicherheitsprüfungen durchführen.

### Dynamische und statische öffentliche IPs

Die meisten Privattarife nutzen **dynamische** öffentliche IPs, die sich ändern können, wenn Ihr Router neu startet oder der Anbieter Adressen neu verteilt. Das ist normal und beeinträchtigt die alltägliche Nutzung nicht. **Statische** IPs bleiben gleich und werden vor allem von Unternehmen genutzt, die Server betreiben, VPN-Gateways einrichten oder auf Freigabelisten angewiesen sind. Anbieter verlangen dafür meist einen Aufpreis.

## Was ist eine private IP-Adresse?

Zu Hause agiert Ihr Router als kleiner Netzwerkverwalter. Per **DHCP** gibt er jedem verbundenen Gerät automatisch eine private IP-Adresse, dazu die eigene Adresse des Routers (das Standard-Gateway) und die DNS-Einstellungen.

Diese privaten Adressen stammen aus Bereichen, die durch Internetstandards (RFC 1918) eigens für lokale Netzwerke reserviert sind. Da sie im öffentlichen Internet nie geroutet werden, lassen sich dieselben Adressen in jedem Haushalt, jedem Büro und jedem Café der Welt konfliktfrei wiederverwenden.

### Private IPv4-Adressbereiche

| Bereich | CIDR-Notation | Anzahl der Adressen | Wo Sie ihn typischerweise sehen |
|---|---|---|---|
| 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | Etwa 16,8 Millionen | Firmennetzwerke, manche Anbieter-Router und Mesh-Systeme |
| 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | Etwa 1 Million | Unternehmensnetze, Docker und virtuelle Maschinen |
| 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | Etwa 65.000 | Die meisten Heimrouter (192.168.0.x oder 192.168.1.x) |

Einige weitere Sonderbereiche sollten Sie kennen. **169.254.x.x** ist eine Link-Local-Adresse, die sich Ihr Gerät selbst gibt, wenn es keinen DHCP-Server erreicht – meist ein Zeichen dafür, dass es zwar mit dem WLAN verbunden ist, aber keine Adresse erhält. **127.0.0.1** ist „localhost“ und verweist immer auf das Gerät selbst.

## Öffentliche und private IP im direkten Vergleich

| Merkmal | Öffentliche IP | Private IP |
|---|---|---|
| Vergeben von | Ihrem Internetanbieter | Ihrem Router (per DHCP) |
| Reichweite | Global, im Internet erreichbar | Nur im lokalen Netzwerk |
| Eindeutigkeit | Zu jedem Zeitpunkt weltweit einmalig | In unzähligen Netzwerken wiederverwendet |
| Wer sie sieht | Websites, Apps, Spieleserver, Mailserver | Geräte im selben Netzwerk |
| Beispiel | 203.0.113.45 | 192.168.1.23 |
| Ändert sich, wenn | der Anbieter sie neu vergibt (dynamisch) | der Router sie neu vergibt oder Sie eine Reservierung festlegen |
| Kosten | Im Tarif enthalten; statische IP evtl. gegen Aufpreis | Kostenlos |

## Wie NAT private und öffentliche Adressen verbindet

**Network Address Translation (NAT)** ist der Grund, warum sich ein Dutzend Geräte eine öffentliche IP teilen können. Wenn Ihr Laptop eine Webseite anfordert, ersetzt der Router die private Adresse des Laptops durch die öffentliche IP, merkt sich, welches Gerät die Anfrage gestellt hat, und schickt sie hinaus. Kommt die Antwort zurück, prüft der Router seine Tabelle und leitet die Antwort an das richtige Gerät weiter.

NAT wurde vor allem eingeführt, weil der Welt die IPv4-Adressen ausgingen, deren theoretische Obergrenze bei etwa 4,3 Milliarden liegt. Ein Nebeneffekt: Unaufgeforderte eingehende Verbindungen können Ihre Geräte nicht direkt erreichen, weil der Router nicht weiß, wohin er sie schicken soll. Das ersetzt keine Firewall, verringert aber die Angriffsfläche.

### Wenn NAT Probleme macht

NAT kann allem im Weg stehen, was eingehende Verbindungen braucht: einem eigenen Spieleserver, manchen Peer-to-Peer-Spielen, dem Fernzugriff auf eine Kamera zu Hause oder einer eigenen Website. Gamer bemerken das oft als NAT-Typ „Strikt“ oder „Moderat“. Abhilfe schaffen UPnP, Portweiterleitungen oder die Gaming- bzw. DMZ-Einstellungen Ihres Routers. Wenn beim Online-Matchmaking zusätzlich Lag auftritt, [machen Sie einen Speedtest](/de), um Ihren Ping zu prüfen, und lesen Sie unter [Welcher Ping ist gut zum Zocken?](/de/blog/what-is-a-good-ping-for-gaming) nach, welche Werte Sie anstreben sollten.

### Und was ist mit CGNAT?

Manche Anbieter, vor allem Mobilfunk, 5G-Internet für zu Hause und einige Satellitenanbieter, nutzen **Carrier-Grade NAT (CGNAT)**. Ihr Router erhält dabei eine Adresse aus einem weiteren gemeinsam genutzten Bereich (100.64.0.0/10), und viele Kunden teilen sich eine öffentliche IP. Wenn die WAN-Adresse in Ihren Routereinstellungen nicht mit der Adresse übereinstimmt, die eine öffentliche IP-Abfrage anzeigt, sitzen Sie wahrscheinlich hinter CGNAT. Zum Surfen und Streamen funktioniert das problemlos, Portweiterleitungen sind ohne Hilfe des Anbieters aber unmöglich.

## So finden Sie Ihre öffentliche und private IP

### Öffentliche IP herausfinden

Am schnellsten geht es auf unserer Seite [Wie ist meine IP?](/de/what-is-my-ip), die die öffentliche Adresse anzeigt, die Websites sehen, zusammen mit Ihrem Anbieter und Ihrem ungefähren Standort. Auch auf der Verwaltungsoberfläche Ihres Routers ist sie meist als WAN- oder Internet-IP aufgeführt.

### Private IP unter Windows herausfinden

1. Drücken Sie **Windows + R**, geben Sie `cmd` ein und drücken Sie die Eingabetaste.
2. Führen Sie `ipconfig` aus.
3. Suchen Sie unter Ihrem aktiven Adapter (WLAN oder Ethernet) nach **IPv4-Adresse**. Das **Standardgateway** ist die private IP Ihres Routers.

### Private IP unter macOS herausfinden

1. Öffnen Sie **Systemeinstellungen** > **Netzwerk** und wählen Sie Ihre Verbindung aus; die IP-Adresse wird unter **Details** angezeigt.
2. Oder öffnen Sie das Terminal und führen Sie `ipconfig getifaddr en0` aus (auf den meisten Macs ist en0 das WLAN).

### Private IP auf iPhone und Android herausfinden

1. **iPhone:** Einstellungen > WLAN > tippen Sie auf **(i)** neben Ihrem Netzwerk und suchen Sie nach **IP-Adresse**.
2. **Android:** Einstellungen > Netzwerk & Internet > WLAN > tippen Sie auf Ihr Netzwerk und schauen Sie unter **Erweitert** oder **Netzwerkdetails**. Die Menübezeichnungen unterscheiden sich je nach Hersteller.

## Datenschutz: Was Ihre öffentliche IP verrät

Ihre öffentliche IP ist keine Wohnadresse, aber auch nicht anonym. Allein anhand einer IP lässt sich meist erkennen:

- Ihr Internetanbieter.
- Ihr ungefährer Standort, oft Stadt oder Region, manchmal auch ungenauer.
- Ob die Adresse zu einem Privatanschluss, einem Rechenzentrum, einem VPN oder einem Mobilfunkanbieter gehört.

Nur Ihr Anbieter kann die IP Ihrem Kundenkonto zuordnen, und das geschieht in der Regel nur auf rechtliche Anordnung. Dennoch werden IPs für Betrugsbewertungen, Ratenbegrenzungen und Geosperren genutzt. Unser Tool [IP-Risikobewertung](/de/ip-risk-score) zeigt, wie solche Systeme eine Adresse einstufen könnten. Ein VPN ersetzt Ihre öffentliche IP durch die Adresse des VPN-Servers; welche Geschwindigkeitseinbußen das mit sich bringt, lesen Sie unter [Macht ein VPN das Internet langsamer?](/de/blog/does-a-vpn-slow-down-internet).

Private IPs hingegen sind für Websites überhaupt nicht sichtbar, und wenn Sie eine davon weitergeben (etwa „mein Laptop hat 192.168.1.15“), verrät das jemandem außerhalb Ihres Netzwerks so gut wie nichts.

## IPv6 verändert das Bild

Bei **IPv6** gibt es so viele Adressen, dass jedes Gerät eine eigene, global routbare Adresse haben kann, wodurch NAT weniger nötig wird. Die meisten IPv6-Heimnetze nutzen dennoch eine Router-Firewall, um unaufgeforderten eingehenden Datenverkehr zu blockieren. Auch IPv6 hat eigene, nur lokal gültige Bereiche (etwa fe80::/10 für Link-Local und fd00::/8 für Unique Local Addresses), die eine ähnliche Rolle spielen wie private IPv4-Adressen. Viele Haushalte betreiben heute IPv4 und IPv6 parallel.

## Fazit

Ihre öffentliche IP ist die einzige Identität Ihres Haushalts im Internet und wird von Ihrem Anbieter vergeben. Ihre privaten IPs sind interne Kennzeichnungen, die Ihr Router jedem Gerät gibt, und NAT verbindet beides, damit alle Geräte zu Hause einen Anschluss gemeinsam nutzen können.

Welche Adresse das Internet gerade sieht, erfahren Sie unter [Wie ist meine IP?](/de/what-is-my-ip). Und falls Ihnen Ihre Verbindung dabei langsam vorkommt, [machen Sie einen kostenlosen Speedtest](/de) und prüfen Sie Download, Upload und Ping in weniger als einer Minute.
