---
title: "Macht ein DNS-Wechsel das Internet schneller? So geht's"
seoTitle: "DNS ändern für schnelleres Internet: Bringt das was?"
description: "Wird das Internet schneller, wenn Sie den DNS-Server ändern? Erfahren Sie, was DNS wirklich beeinflusst, wann sich ein Wechsel lohnt und wie Sie DNS unter Windows, Mac, Smartphone und Router ändern."
excerpt: "Ein DNS-Wechsel erhöht nicht Ihre Download-Geschwindigkeit, kann aber dafür sorgen, dass Websites schneller zu laden beginnen, und zusätzliche Datenschutzfunktionen bieten. Was Sie erwarten können und wie Sie sicher wechseln."
category: "Troubleshooting"
tags: ["DNS", "Surfgeschwindigkeit", "Router-Einstellungen", "Fehlerbehebung"]
keywords: ["dns ändern schnelleres internet", "dns ändern bringt das was", "bester dns server", "dns ändern windows", "dns ändern mac", "schnellster dns server"]
date: "2026-11-06"
coverAlt: "Illustration eines Computers, der eine DNS-Anfrage an einen DNS-Server sendet, der die IP-Adresse einer Website zurückgibt, als Darstellung, wie DNS die Surfgeschwindigkeit beeinflusst"
faq:
  - q: "Erhöht ein DNS-Wechsel die Internetgeschwindigkeit?"
    a: "Ein DNS-Wechsel erhöht weder Ihre Download- noch Ihre Upload-Geschwindigkeit. Er kann jedoch die Verzögerung verringern, bevor eine Website zu laden beginnt, wenn Ihr aktueller DNS-Server langsam oder unzuverlässig ist. Dadurch kann sich das Surfen flotter anfühlen."
  - q: "Welcher DNS-Server ist der schnellste?"
    a: "Es gibt nicht den einen schnellsten DNS-Server für alle, denn die Geschwindigkeit hängt davon ab, wie nah die Server des Anbieters bei Ihnen stehen. Cloudflare (1.1.1.1), Google (8.8.8.8) und Quad9 (9.9.9.9) sind beliebte, weit verbreitete Optionen. Testen Sie einige von Ihrem eigenen Standort aus."
  - q: "Ist es sicher, den DNS-Server zu ändern?"
    a: "Ja, sofern Sie einen seriösen Anbieter nutzen. Ihr DNS-Anbieter kann sehen, welche Domains Sie abfragen, wählen Sie also einen mit klarer Datenschutzrichtlinie. Ein DNS-Wechsel lässt sich leicht rückgängig machen, indem Sie wieder auf automatische Einstellungen umstellen."
  - q: "Kann ein DNS-Wechsel den Ping in Spielen senken?"
    a: "Nein. Der Ping in Spielen hängt vom Netzwerkpfad zum Spieleserver ab, nicht vom DNS. DNS wird nur genutzt, um die Adresse des Servers nachzuschlagen, in der Regel einmal beim Verbinden."
  - q: "Sollte ich den DNS-Server am Router oder an jedem Gerät ändern?"
    a: "Eine Änderung am Router gilt auf einen Schlag für alle Geräte in Ihrem Netzwerk und ist für einen Haushalt die einfachste Lösung. Eine Änderung pro Gerät ist sinnvoll, wenn Sie sie nur auf einem Computer möchten oder keinen Zugriff auf die Router-Einstellungen haben."
---

Ein Wechsel des DNS-Servers **erhöht weder Ihre Download- noch Ihre Upload-Geschwindigkeit**, kann aber dafür sorgen, dass Websites schneller zu laden beginnen, wenn Ihr aktueller DNS langsam ist, und nützliche Funktionen wie das Blockieren von Malware hinzufügen. DNS übernimmt nur die Abfrage, die einen Namen wie example.com in eine IP-Adresse übersetzt. Ist diese Abfrage erledigt, hängt Ihre Geschwindigkeit von Ihrer Verbindung ab, nicht von Ihrem DNS-Anbieter.

**Kurz und knapp**

- DNS beeinflusst, wie schnell eine Verbindung zustande kommt, nicht wie schnell die Daten danach fließen.
- Ein Wechsel hilft vor allem dann, wenn der DNS Ihres Providers langsam oder unzuverlässig ist oder Websites gelegentlich nicht auflöst.
- Beliebte öffentliche Resolver sind Cloudflare (1.1.1.1), Google Public DNS (8.8.8.8) und Quad9 (9.9.9.9).
- Eine Änderung am Router gilt für alle Geräte; die Änderung an einem einzelnen Gerät dauert etwa eine Minute.
- DNS senkt weder den Ping in Spielen noch behebt es Puffern.

## Was DNS eigentlich macht

Das **Domain Name System (DNS)** wird oft als Telefonbuch des Internets bezeichnet. Computer verbinden sich über IP-Adressen (etwa 93.184.215.14), Menschen tippen aber Namen ein. Wenn Sie eine Website aufrufen, fragt Ihr Gerät einen DNS-Resolver: „Welche IP-Adresse gehört zu diesem Namen?“ Der Resolver ermittelt die Antwort und sendet sie zurück, erst dann kann Ihr Browser die Verbindung aufbauen.

Standardmäßig teilt Ihr Router Ihren Geräten die DNS-Server Ihres Internetanbieters zu. Viele Menschen ändern das nie, und bei vielen funktioniert es einwandfrei.

### Warum Abfragen meist schon schnell sind

DNS-Antworten werden **zwischengespeichert** (Cache). Ihr Browser, Ihr Betriebssystem, Ihr Router und der Resolver merken sich aktuelle Antworten für einen vom Websitebetreiber festgelegten Zeitraum. Wenn Sie eine beliebte Website erneut besuchen, ist daher oft gar keine Abfrage über das Netzwerk nötig. Eine neue Abfrage bei einem Resolver in der Nähe dauert typischerweise etwa 10–50 ms, ein langsamer oder weit entfernter Resolver braucht dagegen 100 ms oder mehr.

Eine einzige Webseite kann Abfragen für viele verschiedene Domains auslösen (die Website selbst, Bildserver, Schriften, Analysedienste, Werbung). Ein langsamer Resolver kann sich daher zu einer spürbaren Pause summieren, bevor Seiten erscheinen.

## Wann ein DNS-Wechsel hilft (und wann nicht)

| Situation | Hilft ein DNS-Wechsel? |
|---|---|
| Websites brauchen ein, zwei Sekunden, bis sie zu laden *beginnen*, und laden dann schnell | Wahrscheinlich ja |
| Manche Websites schlagen sporadisch mit „DNS-Server antwortet nicht“ oder „Server nicht gefunden“ fehl | Wahrscheinlich ja |
| Sie möchten Malware- oder Phishing-Domains automatisch blockieren | Ja, mit einem filternden Resolver |
| Sie möchten verschlüsseltes DNS (DNS over HTTPS oder TLS) für mehr Privatsphäre | Ja, mit einem Anbieter, der es unterstützt |
| Ihr Speedtest zeigt niedrige Download- oder Upload-Werte | Nein |
| Videos puffern oder Downloads sind langsam | Nein |
| Der Ping in Spielen ist hoch oder schwankt stark | Nein |
| Das WLAN bricht in bestimmten Räumen ab | Nein |

Liegt Ihr Problem in der unteren Hälfte dieser Tabelle, setzen Sie bei der Verbindung selbst an. [Machen Sie einen kostenlosen Speedtest](/de), um Download, Upload und Ping zu prüfen, und arbeiten Sie dann unsere Ratgeber [Warum ist mein Internet so langsam?](/de/blog/why-is-my-internet-so-slow) oder [Puffern beim Streaming stoppen](/de/blog/how-to-stop-buffering) durch.

## Beliebte öffentliche DNS-Server im Vergleich

Dies sind bekannte, kostenlose öffentliche Resolver. Jeder veröffentlicht zur Ausfallsicherheit eine primäre und eine sekundäre Adresse.

| Anbieter | IPv4-Adressen | Besonderheiten |
|---|---|---|
| Cloudflare | 1.1.1.1 und 1.0.0.1 | Fokus auf Geschwindigkeit und Datenschutz; gefilterte Varianten verfügbar (1.1.1.2 blockiert Malware) |
| Google Public DNS | 8.8.8.8 und 8.8.4.4 | Großes globales Netzwerk, sehr zuverlässig |
| Quad9 | 9.9.9.9 und 149.112.112.112 | Blockiert bekannte schädliche Domains standardmäßig; gemeinnützig |
| OpenDNS (Cisco) | 208.67.222.222 und 208.67.220.220 | Optionale Inhaltsfilter, familienfreundliche Optionen |

Welcher am schnellsten ist, hängt vom Standort und sogar von der Tageszeit ab, denn es kommt darauf an, wie nah der nächstgelegene Server des jeweiligen Anbieters ist und wie gut Ihr Provider daran angebunden ist. Der DNS Ihres eigenen Providers kann manchmal schlicht deshalb der schnellste sein, weil er im selben Netz liegt. Sicher wissen Sie es nur, wenn Sie testen.

### So vergleichen Sie DNS-Antwortzeiten

1. Öffnen Sie unter Windows die Eingabeaufforderung, unter macOS das Terminal.
2. Führen Sie `nslookup example.com 1.1.1.1` aus und wiederholen Sie es mit `8.8.8.8` und `9.9.9.9`. So stellen Sie sicher, dass jeder Resolver antwortet.
3. Führen Sie unter macOS oder Linux `dig example.com @1.1.1.1` aus und achten Sie auf die Zeile „Query time“. Wiederholen Sie das für jeden Resolver und verwenden Sie eine Domain, die Sie in letzter Zeit nicht besucht haben, um zwischengespeicherte Ergebnisse zu vermeiden.
4. Führen Sie jeden Test mehrmals durch und vergleichen Sie die typischen Zeiten, nicht ein einzelnes Ergebnis.

Kostenlose Benchmark-Tools können das für viele Resolver automatisieren, wenn Sie einen gründlicheren Vergleich möchten.

## So ändern Sie DNS unter Windows

Unter Windows 11:

1. Öffnen Sie **Einstellungen** > **Netzwerk und Internet**.
2. Wählen Sie **WLAN** (oder **Ethernet**) und klicken Sie dann auf Ihre Verbindung oder auf **Hardwareeigenschaften**.
3. Klicken Sie neben **DNS-Serverzuweisung** auf **Bearbeiten** und wählen Sie **Manuell**.
4. Aktivieren Sie **IPv4** und geben Sie einen bevorzugten und einen alternativen DNS-Server ein (zum Beispiel 1.1.1.1 und 1.0.0.1).
5. Stellen Sie optional **DNS über HTTPS** auf „Ein“, falls die Option für Ihren gewählten Anbieter angezeigt wird.
6. Klicken Sie auf **Speichern** und führen Sie anschließend in der Eingabeaufforderung `ipconfig /flushdns` aus, um alte Cache-Einträge zu löschen.

Unter Windows 10 gehen Sie zu **Systemsteuerung** > **Netzwerk- und Freigabecenter** > **Adaptereinstellungen ändern**, klicken mit der rechten Maustaste auf Ihre Verbindung, wählen **Eigenschaften**, markieren **Internetprotokoll, Version 4 (TCP/IPv4)** und tragen die Adressen unter „Folgende DNS-Serveradressen verwenden“ ein.

## So ändern Sie DNS auf Mac, iPhone und Android

### macOS

1. Öffnen Sie **Systemeinstellungen** > **Netzwerk**.
2. Wählen Sie Ihre aktive Verbindung (WLAN oder Ethernet) und klicken Sie auf **Details**.
3. Wählen Sie **DNS**, klicken Sie auf **+** und fügen Sie Ihre bevorzugten Server hinzu. Alte Einträge können Sie bei Bedarf mit **–** entfernen.
4. Klicken Sie auf **OK**. Um den Cache zu leeren, führen Sie im Terminal `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` aus.

### iPhone und iPad

1. Gehen Sie zu **Einstellungen** > **WLAN** und tippen Sie auf das **(i)** neben Ihrem Netzwerk.
2. Tippen Sie auf **DNS konfigurieren**, wählen Sie **Manuell** und fügen Sie Ihre Server hinzu.
3. Tippen Sie auf **Sichern**. Die Einstellung gilt nur für dieses WLAN.

### Android

1. Gehen Sie zu **Einstellungen** > **Netzwerk und Internet** (oder **Verbindungen**) > **Privates DNS**.
2. Wählen Sie **Hostname des privaten DNS-Anbieters** und geben Sie den Hostnamen des Anbieters ein, etwa `one.one.one.one` für Cloudflare oder `dns.google` für Google.
3. Speichern Sie. Damit wird verschlüsseltes DNS over TLS sowohl im WLAN als auch über mobile Daten genutzt. Die Menübezeichnungen variieren je nach Hersteller.

## So ändern Sie DNS am Router

Eine DNS-Änderung am Router gilt für jedes Gerät, das automatische Einstellungen nutzt, einschließlich Fernsehern und Konsolen.

1. Ermitteln Sie die Adresse Ihres Routers (oft 192.168.0.1 oder 192.168.1.1; führen Sie unter Windows `ipconfig` aus und suchen Sie nach „Standardgateway“).
2. Öffnen Sie diese Adresse im Browser und melden Sie sich an, oder nutzen Sie die App Ihres Routers.
3. Suchen Sie nach **DNS**, meist in den Einstellungen unter **Internet**, **WAN** oder **DHCP**.
4. Ersetzen Sie den automatischen DNS durch Ihre gewählten primären und sekundären Server.
5. Speichern Sie und starten Sie die Geräte neu oder verbinden Sie sie erneut mit dem WLAN, damit sie die Änderung übernehmen.

Manche vom Provider gestellte Router sperren die DNS-Einstellungen. Ändern Sie die Einstellung in diesem Fall an den einzelnen Geräten.

## Datenschutz und Sicherheit

Wer Ihren DNS-Resolver betreibt, kann sehen, welche Domainnamen Ihre Geräte abfragen. Ein Wechsel vom Provider zu einem öffentlichen Anbieter verlagert diese Einsicht nur, statt sie zu beseitigen. Lesen Sie daher die Datenschutzrichtlinie des Anbieters. Verschlüsseltes DNS (DNS over HTTPS oder DNS over TLS) verhindert, dass andere auf dem Netzwerkpfad Ihre Abfragen mitlesen oder manipulieren, was vor allem in öffentlichen WLANs nützlich ist.

Beachten Sie, dass manche Arbeitgeber, Schulen und Jugendschutz-Lösungen auf bestimmte DNS-Einstellungen angewiesen sind. Eine DNS-Änderung an einem verwalteten Gerät kann interne Seiten unerreichbar machen oder gegen Richtlinien verstoßen. Wenn Sie ein VPN nutzen, stellt dieses in der Regel eigene DNS-Server bereit; siehe [Macht ein VPN das Internet langsamer?](/de/blog/does-a-vpn-slow-down-internet). Unter welcher öffentlichen IP Ihr Datenverkehr erscheint, prüfen Sie mit unserem Tool [Wie ist meine IP?](/de/what-is-my-ip).

## Fazit

Ein DNS-Wechsel ist eine schnelle, kostenlose und umkehrbare Anpassung, die das Surfen reaktionsfreudiger wirken lassen und Sicherheitsfilter hinzufügen kann, aber er erhöht weder Ihre Mbit/s noch senkt er Ihren Ping in Spielen. Er lohnt sich, wenn Seiten zögern, bevor sie laden, oder wenn der DNS Ihres Providers unzuverlässig ist.

Fühlt sich Ihr Internet nach dem Wechsel immer noch langsam an, liegt die Ursache woanders. [Testen Sie Ihre Internetgeschwindigkeit](/de), um zu prüfen, ob Download, Upload und Latenz dem entsprechen, wofür Sie bezahlen.
