---
title: "Was ist Bufferbloat? Warum Ihr Internet unter Last laggt"
seoTitle: "Was ist Bufferbloat? Ursachen, Test und Lösungen"
description: "Was ist Bufferbloat? Erfahren Sie, warum der Ping bei ausgelasteter Leitung in die Höhe schießt, wie Sie Bufferbloat testen und wie SQM und Smart Queues den Lag dauerhaft beheben."
excerpt: "Wenn Spiele laggen und Videocalls stocken, sobald jemand einen Download startet, ist Bufferbloat die wahrscheinliche Ursache. Hier erfahren Sie, was dahintersteckt, wie Sie es messen und wie Sie es beheben."
category: "Gaming & Latency"
tags: ["Bufferbloat", "Latenz", "Ping", "Router-Einstellungen", "Gaming"]
keywords: ["was ist bufferbloat", "bufferbloat test", "bufferbloat beheben", "ping steigt beim download", "latenz unter last", "sqm router einstellung"]
date: "2026-11-06"
coverAlt: "Illustration eines überfüllten Router-Puffers, der während eines großen Downloads eine Ping-Spitze im Diagramm verursacht, zur Erklärung von Bufferbloat"
faq:
  - q: "Was ist Bufferbloat, einfach erklärt?"
    a: "Bufferbloat ist eine zusätzliche Verzögerung, die entsteht, wenn Router und Modems bei ausgelasteter Leitung zu viele Datenpakete in einer Warteschlange zurückhalten. Die Geschwindigkeit wirkt normal, doch der Ping steigt stark an – Spiele, Videocalls und das Surfen fühlen sich träge an, sobald jemand etwas hoch- oder herunterlädt."
  - q: "Wie erkenne ich, ob ich Bufferbloat habe?"
    a: "Vergleichen Sie Ihren Ping bei ruhender Verbindung mit dem Ping während eines Speedtests oder eines großen Downloads. Steigt die Latenz unter Last um mehr als etwa 30 bis 50 ms, liegt spürbarer Bufferbloat vor; ein Anstieg um 100 ms oder mehr ist gravierend."
  - q: "Behebt mehr Bandbreite Bufferbloat?"
    a: "Nicht zuverlässig. Mit einem schnelleren Tarif ist die Leitung zwar seltener voll ausgelastet, doch sobald sie es ist, verursachen überdimensionierte Puffer dieselben Latenzspitzen. Die eigentliche Lösung ist ein intelligenteres Warteschlangenmanagement wie SQM."
  - q: "Was ist SQM beim Router?"
    a: "SQM (Smart Queue Management) ist eine Router-Funktion, die den Datenverkehr knapp unterhalb Ihrer Leitungsgeschwindigkeit drosselt und Algorithmen wie fq_codel oder CAKE nutzt, um Warteschlangen kurz zu halten. So bleibt die Latenz auch bei voll ausgelasteter Verbindung niedrig."
  - q: "Beeinträchtigt Bufferbloat das Gaming?"
    a: "Ja. Onlinespiele senden kleine, zeitkritische Datenpakete. Stecken diese hinter einer Warteschlange aus Download- oder Upload-Daten fest, kommt es zu Rubber-Banding, verzögerten Treffern und Ping-Spitzen – selbst bei einer schnellen Verbindung."
---

**Bufferbloat** ist der Lag, der entsteht, wenn Ihre Internetverbindung ausgelastet ist: Ein Router oder Modem puffert weit mehr Daten, als er sollte, sodass jedes Paket – auch Ihre Spieleingaben und Ihre Stimme im Telefonat – in der Schlange warten muss. Die Geschwindigkeit der Verbindung wirkt normal, doch der Ping kann von 20 ms auf mehrere Hundert Millisekunden springen, sobald jemand einen großen Download oder Upload startet. Bufferbloat ist einer der häufigsten Gründe, warum sich eine „schnelle“ Verbindung trotzdem langsam und träge anfühlt.

**Das Wichtigste in Kürze**

- Bufferbloat ist ein Latenzproblem, kein Bandbreitenproblem.
- Das typische Anzeichen: Der Ping ist im Leerlauf in Ordnung, steigt aber bei Downloads, Uploads oder Speedtests stark an.
- Upload-Verkehr (Cloud-Backups, Videocalls, Dateifreigaben) ist ein häufiger Auslöser, weil die Upload-Leitung meist kleiner ist.
- Die wirksamste Lösung ist Smart Queue Management (SQM) auf dem Router mit Algorithmen wie fq_codel oder CAKE.
- Ein schnellerer Tarif allein löst das Problem in der Regel nicht.

## Wie Bufferbloat entsteht

Jeder Router, jedes Modem und jedes Netzwerkgerät hat Puffer: kleine Speicherbereiche, die Datenpakete vorübergehend aufnehmen, wenn sie schneller ankommen, als sie weitergeschickt werden können. Puffer sind sinnvoll. Sie fangen kurze Lastspitzen ab und verhindern unnötigen Paketverlust.

Das Problem ist ihre Größe. Speicher wurde billig, und viele Geräte werden mit Puffern ausgeliefert, die Daten für Hunderte Millisekunden, manchmal sogar Sekunden, aufnehmen können. Ist Ihre Verbindung durch einen großen Download oder Upload ausgelastet, füllt sich dieser Puffer und bleibt voll.

TCP, das Protokoll hinter den meisten Downloads, erhöht seine Senderate so lange, bis es Paketverlust feststellt. Bei einem riesigen Puffer werden Pakete lange Zeit nicht verworfen – sie warten einfach. TCP sendet also weiter, die Warteschlange wächst, und jedes neue Paket stellt sich hinten an. Ein Spielpaket, das eigentlich 20 ms bräuchte, steckt dann womöglich hinter einer großen Menge gepufferter Download-Daten fest und kommt erst 300 ms später an.

### Warum es meist am Router oder Modem passiert

Bufferbloat baut sich am **Engpass** auf, also am langsamsten Abschnitt der Strecke. In den meisten Haushalten ist das die Verbindung zwischen Ihrem Modem und Ihrem Internetanbieter, vor allem in Upload-Richtung. Ihr Heimnetz mag intern mit 1 Gbit/s laufen – wenn Ihr Tarif aber nur mit 20 Mbit/s hochlädt, stauen sich die Pakete genau dort. Auch WLAN kann bei schwachem Signal zum Engpass werden.

## Wie sich Bufferbloat bemerkbar macht

Da Speedtests oft nur Download und Upload anzeigen, bleibt Bufferbloat leicht unentdeckt. Typische Symptome:

- **Gaming:** Ping-Spitzen, Rubber-Banding und verzögerte Trefferregistrierung, sobald jemand anderes das Internet nutzt. Richtwerte für die Latenz finden Sie in unserem Artikel [Welcher Ping ist gut zum Zocken?](/de/blog/what-is-a-good-ping-for-gaming).
- **Videocalls:** Ihre Stimme klingt plötzlich roboterhaft oder das Bild friert ein, sobald ein Cloud-Backup oder Upload startet.
- **Surfen:** Seiten brauchen während eines großen Downloads ein paar Sekunden, bis sie überhaupt laden – obwohl der Download selbst schnell ist.
- **Smart Speaker und Sprachassistenten:** spürbar verzögerte Antworten, wenn das Netz ausgelastet ist.

Verschwindet das Problem, sobald der Download beendet ist, ist eher Bufferbloat die Ursache als ein schwaches Signal oder ein langsamer Tarif.

## So testen Sie auf Bufferbloat

Ziel ist es, die Latenz bei ruhender Verbindung mit der Latenz bei voller Auslastung zu vergleichen. Dafür reichen Werkzeuge, die Sie bereits haben.

1. Verbinden Sie Ihren Computer nach Möglichkeit per Ethernet-Kabel mit dem Router, damit WLAN-Probleme das Ergebnis nicht verfälschen.
2. Pausieren Sie datenintensive Aktivitäten anderer Geräte (Streaming, Downloads, Backups).
3. Messen Sie die Latenz im Leerlauf mit unserem [Ping-Test](/de/tools/ping-test) oder im Terminal mit `ping 8.8.8.8` (unter macOS und Linux mit Strg+C beenden; unter Windows `ping -t 8.8.8.8` verwenden).
4. Lassen Sie den Ping in einem Terminalfenster weiterlaufen und starten Sie im Browser einen [vollständigen Speedtest](/de).
5. Beobachten Sie die Ping-Zeiten während der Download-Phase und anschließend während der Upload-Phase.
6. Notieren Sie den Anstieg. Die Differenz zwischen dem Ping im Leerlauf und unter Last ist Ihr Bufferbloat.

### So lesen Sie die Ergebnisse

| Ping-Anstieg unter Last | Bedeutung | Was Sie bemerken |
|---|---|---|
| Unter 5 ms | Hervorragend, praktisch kein Bufferbloat | Nichts; Spiele und Calls laufen flüssig |
| 5–30 ms | Leicht | Für die meisten Nutzer kaum spürbar |
| 30–100 ms | Mäßig | Gelegentlicher Lag in Spielen und abgehackte Calls bei hoher Auslastung |
| 100–300 ms | Stark | Spiele und Calls haben Probleme, sobald jemand etwas herunterlädt |
| Über 300 ms | Sehr stark | Surfen fühlt sich zäh an; Echtzeit-Anwendungen sind unter Last unbrauchbar |

Diese Bereiche sind gängige Faustregeln, kein offizieller Standard. Verursacht die Upload-Phase eine deutlich größere Spitze als die Download-Phase, sollten Sie sich bei der Fehlerbehebung auf den Upload konzentrieren. Der Jitter steigt meist zusammen mit dem Bufferbloat, daher lohnt sich auch ein Blick in unseren Artikel [Was sind Jitter und Paketverlust?](/de/blog/what-is-jitter-and-packet-loss).

## So beheben Sie Bufferbloat

### 1. SQM bzw. Smart Queues aktivieren

**Smart Queue Management (SQM)** ist die wirksamste Lösung. Es leistet zwei Dinge: Erstens begrenzt es Ihren Datenverkehr auf knapp unter Ihre tatsächliche Leitungsgeschwindigkeit, sodass sich die Warteschlange in Ihrem Router bildet (den Sie kontrollieren) statt im Modem oder beim Anbieter. Zweitens nutzt es moderne Warteschlangen-Algorithmen wie **fq_codel** oder **CAKE**, die Warteschlangen kurz halten und kleinen, zeitkritischen Paketen fair den Vortritt lassen.

Die Hersteller verwenden unterschiedliche Bezeichnungen. Halten Sie Ausschau nach:

- „Smart Queue Management“, „SQM“ oder „Smart Queues“
- „Adaptive QoS“ oder „Bandbreitenverwaltung“ mit Optionen für fq_codel oder CAKE
- Einstellungen wie „Anti-Bufferbloat“ oder „Latenzoptimierung“ bei Gaming-Routern

Alternative Firmware wie OpenWrt bringt SQM auf vielen unterstützten Routern mit.

### 2. Die Drosselrate richtig einstellen

SQM funktioniert nur, wenn es unterhalb Ihrer tatsächlichen Geschwindigkeit drosselt.

1. Führen Sie zu verschiedenen Tageszeiten mehrere Speedtests per Ethernet durch und notieren Sie Ihre typischen Download- und Upload-Werte.
2. Stellen Sie das Download-Limit von SQM auf etwa 85–95 % Ihres gemessenen Downloads ein.
3. Stellen Sie das Upload-Limit auf etwa 85–95 % Ihres gemessenen Uploads ein.
4. Messen Sie den Ping unter Last erneut. Bleiben Spitzen bestehen, senken Sie die Limits noch etwas weiter.

Sie verzichten auf einen kleinen Teil der Spitzengeschwindigkeit und erhalten dafür eine dauerhaft niedrige Latenz – ein Tausch, auf den sich die meisten Gamer und Homeoffice-Nutzer gerne einlassen.

### 3. Wichtige Geräte per QoS priorisieren

Bietet Ihr Router kein SQM, kann klassisches QoS (Quality of Service) helfen, das etwa eine Spielkonsole oder einen Arbeitslaptop bevorzugt. Das ist weniger wirksam als SQM, weil die Warteschlange dadurch nicht kürzer wird, kann wichtigen Datenverkehr aber nach vorne schieben.

### 4. Upload-intensive Apps im Griff behalten

Cloud-Fotobackups, Dateisynchronisierung, Überwachungskameras, die Aufnahmen hochladen, und Uploads von Spielkonsolen können eine kleine Upload-Leitung vollständig auslasten. Planen Sie solche Vorgänge für die Nacht ein oder begrenzen Sie die Upload-Rate in den Einstellungen der jeweiligen App.

### 5. Modem und WLAN überprüfen

Manche älteren Kabelmodems sind besonders anfällig für Bufferbloat beim Upload. Wenn Sie Ihre Hardware vom Anbieter mieten, fragen Sie nach einem neueren Modell. Neuere DOCSIS-3.1-Modems unterstützen Active Queue Management, das Bufferbloat beim Upload verringern kann. Auch eine schwache WLAN-Verbindung kann eine eigene Warteschlange erzeugen – ein besseres Signal hilft also ebenfalls; siehe [Ethernet vs. WLAN](/de/blog/ethernet-vs-wifi).

## Behebt ein schnellerer Internettarif Bufferbloat?

Nur teilweise. Mit einem schnelleren Tarif ist Ihre Leitung seltener voll ausgelastet, sodass Sie den Lag womöglich seltener bemerken. Doch sobald sie voll ist – ob durch ein Spiele-Update, einen 4K-Stream oder eine große Cloud-Synchronisierung –, verhält sich ein überdimensionierter Puffer genauso wie vorher. Viele Nutzer wechseln den Tarif, freuen sich über schnellere Downloads und stellen dann fest, dass ihre Spiele trotzdem laggen, sobald die Konsole einen Patch herunterlädt.

Warteschlangenmanagement behebt die Ursache; mehr Bandbreite verringert nur, wie oft Sie sie auslösen. Steht für Sie die Latenz im Vordergrund, bringt SQM auf einem ordentlichen Router oft mehr als ein Tarif-Upgrade.

## Fazit

Bufferbloat erklärt, warum eine Verbindung im Test schnell ist und sich trotzdem träge anfühlt: Überdimensionierte Warteschlangen im Modem oder Router lassen jedes Paket warten, sobald die Leitung ausgelastet ist. Die Lösung ist nicht mehr Geschwindigkeit, sondern intelligenteres Warteschlangenmanagement – idealerweise SQM mit fq_codel oder CAKE, eingestellt knapp unter Ihrer tatsächlichen Leitungsrate.

Beginnen Sie mit einer Messung. [Machen Sie einen Speedtest](/de) und behalten Sie dabei Ihren Ping im Blick. Vergleichen Sie die Latenz im Leerlauf und unter Last – liegt der Unterschied bei mehr als etwa 30 ms, lohnt es sich, Smart Queues zu aktivieren und erneut zu testen.
