---
title: "Was sind Jitter und Paketverlust? So testen und beheben Sie sie"
seoTitle: "Jitter und Paketverlust erklärt: Testen und beheben"
description: "Erfahren Sie, was Jitter und Paketverlust sind, welche Werte gut oder schlecht sind, wie Sie sie unter Windows und macOS testen und welche Lösungen wirklich helfen."
excerpt: "Jitter und Paketverlust sorgen für abgehackte Calls und Lag-Spitzen, selbst wenn die Geschwindigkeit stimmt. Hier erfahren Sie, was dahintersteckt, wie Sie es messen und wie Sie es beheben."
category: "Gaming & Latency"
tags: ["Jitter", "Paketverlust", "Latenz", "Ping", "Online-Gaming"]
keywords: ["was ist jitter", "was ist paketverlust", "paketverlust beheben", "jitter test", "guter jitter wert gaming", "paketverlust test", "jitter und paketverlust"]
date: "2026-11-06"
coverAlt: "Illustration von Datenpaketen, die ungleichmäßig ankommen oder ganz verloren gehen, zur Darstellung von Jitter und Paketverlust in einer Netzwerkverbindung"
faq:
  - q: "Was ist ein guter Jitter-Wert?"
    a: "Für die meisten Anwendungen ist ein Jitter unter etwa 30 ms akzeptabel, unter 10 ms ist er sehr gut. Kompetitive Gamer und alle, die häufig Videocalls führen, sollten einen einstelligen Jitter anstreben."
  - q: "Wie viel Paketverlust ist akzeptabel?"
    a: "Idealerweise 0 %. Gelegentlicher Verlust unter 1 % fällt meist nicht auf, doch alles, was dauerhaft über 1–2 % liegt, führt in der Regel zu hörbaren Aussetzern in Telefonaten und zu Rubber-Banding in Spielen."
  - q: "Kann WLAN Paketverlust verursachen?"
    a: "Ja. Störungen, ein schwaches Signal und überfüllte Kanäle führen dazu, dass WLAN-Frames erneut gesendet werden müssen oder verloren gehen – das zeigt sich als Jitter und Paketverlust. Ein Test per Ethernet-Kabel ist der schnellste Weg, das WLAN als Ursache zu bestätigen oder auszuschließen."
  - q: "Ist Jitter dasselbe wie Ping?"
    a: "Nein. Der Ping gibt an, wie lange ein Hin- und Rückweg dauert; der Jitter beschreibt, wie stark diese Zeit von Paket zu Paket schwankt. Eine Verbindung kann einen niedrigen durchschnittlichen Ping, aber hohen Jitter haben – und fühlt sich dann trotzdem instabil an."
  - q: "Kann mein Internetanbieter Paketverlust beheben?"
    a: "Tritt der Verlust auch bei einer Kabelverbindung auf und haben Sie Ihre eigene Hardware als Ursache ausgeschlossen, liegt das Problem wahrscheinlich an der Leitung oder im Netz Ihres Anbieters. Sammeln Sie Testergebnisse zu verschiedenen Tageszeiten und wenden Sie sich damit an den Kundendienst."
---

**Jitter** ist die Schwankung der Zeit, die Datenpakete für den Weg durch Ihre Verbindung brauchen, und **Paketverlust** ist der Anteil der Pakete, die gar nicht erst ankommen. Beides sind Maße für die *Qualität* einer Verbindung, nicht für ihre Geschwindigkeit. Deshalb kann eine Leitung, die im Test 500 Mbit/s erreicht, trotzdem roboterhaft klingende Telefonate und plötzliche Lag-Spitzen in Spielen verursachen. Die gute Nachricht: Beides lässt sich in einer Minute messen, und die meisten Ursachen können Sie zu Hause selbst beheben.

**Das Wichtigste in Kürze**

- Ein Jitter unter etwa 30 ms reicht für die meisten Nutzer aus; unter 10 ms ist ideal für Gaming und Calls.
- Der Paketverlust sollte 0 % betragen. Alles, was regelmäßig über 1 % liegt, ist ein echtes Problem, das Sie beheben sollten.
- WLAN-Störungen und eine überlastete Verbindung (Bufferbloat) sind die beiden häufigsten Ursachen im Heimnetz.
- Ein Test per Ethernet trennt WLAN-Probleme in einem Schritt von Problemen beim Anbieter.
- Echtzeit-Anwendungen (Calls, Spiele, Cloud-Gaming) leiden weitaus stärker als Downloads oder Streaming.

## Was ist Jitter, einfach erklärt?

Jedes Mal, wenn Ihr Gerät mit einem Server kommuniziert, werden die Daten in kleine Pakete aufgeteilt. Im Idealfall braucht jedes Paket gleich lange für den Weg. In der Praxis schwankt die Verzögerung: Ein Paket kommt nach 20 ms an, das nächste nach 45 ms, das darauffolgende nach 22 ms. Diese Schwankung ist der Jitter, meist in Millisekunden angegeben als durchschnittliche Differenz zwischen aufeinanderfolgenden Latenzmessungen.

Jitter ist wichtig, weil Echtzeit-Anwendungen Pakete in einem gleichmäßigen Rhythmus benötigen. Eine Videocall-App spielt Audio in winzigen Abschnitten ab; kommt ein Abschnitt zu spät, wartet die App entweder (was die Verzögerung erhöht) oder überspringt ihn (was zu einem Aussetzer führt). Apps nutzen einen **Jitter-Puffer**, um das auszugleichen. Je größer der Jitter, desto größer muss dieser Puffer jedoch sein – und desto mehr Verzögerung hören Sie im Gespräch.

### Jitter vs. Ping vs. Latenz

Die **Latenz** ist die Zeit, die ein Paket bis zu seinem Ziel braucht, und **Ping** ist das gängige Werkzeug – und die übliche Bezeichnung – für die Messung der Round-Trip-Latenz. Der Jitter wird aus einer Reihe von Ping-Messungen abgeleitet: Er beschreibt, wie *gleichmäßig* diese sind. Mehr zu Richtwerten für die Latenz lesen Sie in unserem Ratgeber [Welcher Ping ist gut zum Zocken?](/de/blog/what-is-a-good-ping-for-gaming).

## Was ist Paketverlust?

Paketverlust ist der prozentuale Anteil der gesendeten Pakete, die ihr Ziel nie erreichen. Netzwerke sind darauf ausgelegt, ein wenig Verlust zu verkraften. Bei Downloads und Webseiten senden Protokolle wie TCP fehlende Pakete einfach erneut, sodass Sie meist eher eine Verlangsamung als einen Fehler bemerken.

Bei Echtzeit-Verkehr ist das anders. Sprache, Videocalls und viele Onlinespiele nutzen Protokolle, bei denen ein erneut gesendetes Paket zu spät käme, um noch nützlich zu sein. Ein verlorenes Paket im Telefonat wird zu einem abgeschnittenen Wort, im Spiel zu einer Figur, die sich wegteleportiert, oder zu einem Schuss, der nicht registriert wird. Schon geringe Verluste können in diesen Anwendungen spürbar sein.

## Welche Werte für Jitter und Paketverlust sind gut oder schlecht?

Es gibt keinen einheitlichen offiziellen Grenzwert, doch die folgenden Bereiche entsprechen gängigen Empfehlungen von VoIP- und Gaming-Anbietern. Verstehen Sie sie als praktische Faustregeln.

| Messwert | Hervorragend | Akzeptabel | Spürbare Probleme |
|---|---|---|---|
| Jitter | Unter 10 ms | 10–30 ms | Über 30 ms |
| Paketverlust | 0 % | Unter 1 % | 1–2 % oder mehr |
| Ping (zur Einordnung) | Unter 30 ms | 30–80 ms | Über 100 ms |

Ein paar Feinheiten sollten Sie kennen: Ein einzelner Test mit einer kurzen Spitze sagt wenig aus; aussagekräftig sind gleichbleibende Ergebnisse über mehrere Tests hinweg. Und Jitter, der nur auftritt, während jemand anderes etwas hoch- oder herunterlädt, deutet auf eine ganz bestimmte Ursache hin, die wir weiter unten erklären.

## So testen Sie Jitter und Paketverlust

Den Jitter können Sie im Browser messen, den Paketverlust mit Werkzeugen, die bereits in Ihrem Computer integriert sind.

### Jitter im Browser testen

1. Beenden Sie Downloads, Cloud-Backups und Streaming auf anderen Geräten, wenn Sie einen sauberen Ausgangswert möchten.
2. [Machen Sie einen kostenlosen Speedtest](/de) und notieren Sie neben Download und Upload auch Ping und Jitter.
3. Wiederholen Sie den Test zwei- oder dreimal im Abstand von einigen Minuten, um zu sehen, ob der Jitter stabil ist.
4. Führen Sie ihn noch einmal durch, während ein anderes Gerät ein Video streamt oder eine Datei hochlädt. Ein deutlicher Anstieg des Jitters unter Last ist ein starkes Indiz.

Wenn Sie sich ganz auf die Latenz konzentrieren möchten, führt unser [Ping-Test](/de/tools/ping-test) wiederholte Latenzmessungen durch und zeigt, wie gleichmäßig diese ausfallen.

### Paketverlust unter Windows testen

1. Drücken Sie die Windows-Taste, geben Sie `cmd` ein und öffnen Sie die Eingabeaufforderung.
2. Führen Sie `ping -n 100 8.8.8.8` aus, um 100 Pings an einen öffentlichen DNS-Server zu senden.
3. Sehen Sie sich nach Abschluss die Zusammenfassung an: Sie zeigt gesendete und empfangene Pakete sowie den prozentualen Verlust.
4. Für eine Ansicht Hop für Hop führen Sie `pathping 8.8.8.8` aus. Das dauert einige Minuten, zeigt aber, an welcher Stelle der Route der Verlust beginnt.

### Paketverlust unter macOS oder Linux testen

1. Öffnen Sie das Terminal.
2. Führen Sie `ping -c 100 8.8.8.8` aus.
3. Lesen Sie in der Zusammenfassung am Ende den Wert „packet loss“ ab.
4. Mit `traceroute 8.8.8.8` sehen Sie, welchen Weg Ihr Datenverkehr nimmt.

Ein Hinweis zur Vorsicht: Manche Router im Internet behandeln Ping-Antworten bewusst mit niedriger Priorität. Sehen Sie bei `pathping` oder `traceroute` Verluste an einem Hop in der Mitte, aber *nicht* am endgültigen Ziel, ist dieser Hop in der Regel nicht das Problem. Entscheidend ist ein Verlust, der an einem Hop beginnt und sich bis zum Ende fortsetzt.

## Was verursacht Jitter und Paketverlust?

Die meisten Probleme lassen sich wenigen Kategorien zuordnen. Sie sind hier ungefähr danach sortiert, wie häufig sie sich in einem typischen Haushalt als Ursache herausstellen.

### WLAN-Störungen und schwaches Signal

WLAN ist ein gemeinsam genutztes Funkmedium. Die Netze der Nachbarn, Mikrowellen, Bluetooth-Geräte, dicke Wände und die Entfernung zum Router führen dazu, dass Frames fehlschlagen und erneut gesendet werden müssen. Wiederholte Übertragungen zeigen sich als Jitter; Frames, die wiederholt fehlschlagen, werden zu Paketverlust. Besonders in Mehrfamilienhäusern ist das 2,4-GHz-Band oft stark überfüllt.

### Überlastung der eigenen Verbindung (Bufferbloat)

Ist Ihre Verbindung ausgelastet – durch ein Cloud-Backup, einen Spiele-Download oder jemanden, der ein Video hochlädt –, füllt sich die Warteschlange Ihres Routers. Pakete stehen Schlange, die Latenz schießt in die Höhe, und der Jitter steigt sprunghaft an. Dieser Effekt heißt Bufferbloat und ist einer der häufigsten Gründe, warum Spiele „nur abends“ laggen. Ausführlich erklären wir das in [Was ist Bufferbloat?](/de/blog/what-is-bufferbloat).

### Defekte Kabel, Anschlüsse oder Geräte

Ein beschädigtes Ethernet-Kabel, ein lockerer Koax-Stecker, ein überhitzter Router oder ein in die Jahre gekommenes Modem können zeitweise Pakete verlieren. Auch ältere Powerline-Adapter sind eine häufige Ursache für Jitter.

### Probleme beim Anbieter und im Netz

Leitungsrauschen bei DSL, Signalprobleme im Kabelnetz, überlastete Knotenpunkte in der Nachbarschaft zu Stoßzeiten oder eine schlechte Route zwischen Ihrem Anbieter und einem Spieleserver können Verluste und Jitter verursachen, die sich mit keiner Einstellung zu Hause beheben lassen.

### Probleme am Gerät selbst

Veraltete Netzwerktreiber, aggressive Energiesparfunktionen bei WLAN-Adaptern und Hintergrund-Apps (Sync-Clients, Updates) können auf einem einzelnen Gerät für Jitter sorgen, während andere Geräte im Netz einwandfrei funktionieren.

## So beheben Sie Jitter und Paketverlust

Gehen Sie die folgenden Schritte der Reihe nach durch. Jeder Schritt behebt entweder das Problem oder grenzt ein, wo es liegt.

1. **Modem und Router neu starten.** Schalten Sie beide für 30 Sekunden aus und dann wieder ein. Das beseitigt Speicherlecks und hängende Zustände – und kostet nichts.
2. **Mit einem Ethernet-Kabel testen.** Schließen Sie Ihren Computer direkt an den Router an und testen Sie erneut. Verschwinden Jitter und Verlust, liegt das Problem am WLAN. Unser [Vergleich Ethernet vs. WLAN](/de/blog/ethernet-vs-wifi) erklärt, warum eine Kabelverbindung so viel stabiler ist.
3. **Das WLAN verbessern, falls es die Ursache ist.** Gehen Sie näher an den Router, wechseln Sie ins 5-GHz-Band, wählen Sie einen weniger belegten Kanal oder ergänzen Sie einen Mesh-Knoten für entfernte Räume.
4. **Konkurrierenden Datenverkehr stoppen.** Pausieren Sie Cloud-Backups, große Downloads und Spiele-Updates während Calls und Matches. Prüfen Sie auch andere Geräte.
5. **QoS oder Smart Queue Management aktivieren.** Viele Router bieten QoS, manche auch SQM-Funktionen (oft als fq_codel oder CAKE bezeichnet), die die Latenz unter Last deutlich senken. Das ist die wirksamste Lösung gegen Jitter, der durch Bufferbloat entsteht.
6. **Verdächtige Hardware austauschen.** Tauschen Sie das Ethernet-Kabel, probieren Sie einen anderen Router-Port und prüfen Sie, ob Koax-Stecker handfest angezogen sind. Ist Ihr Modem mehrere Jahre alt oder ein veraltetes Gerät vom Anbieter, fragen Sie nach einem Austausch.
7. **Treiber und Firmware aktualisieren.** Aktualisieren Sie die Firmware Ihres Routers und den Treiber des Netzwerkadapters Ihres Computers, und deaktivieren Sie bei Windows-Laptops die Energiesparfunktion des WLAN-Adapters.
8. **Den Anbieter mit Belegen kontaktieren.** Bleibt der Verlust bei einer Kabelverbindung ohne konkurrierenden Datenverkehr bestehen, protokollieren Sie mehrere `ping`-Ergebnisse zu verschiedenen Tageszeiten und schicken Sie diese an den Kundendienst. Konkrete Zahlen führen schneller zu einer Eskalation als „Mein Internet ist schlecht“.

## Beeinflussen Jitter oder Paketverlust das Speedtest-Ergebnis?

Teilweise. Paketverlust senkt die gemessenen Download- und Upload-Geschwindigkeiten, weil TCP langsamer wird, sobald es Verluste erkennt. Jitter allein senkt die Geschwindigkeitswerte nicht unbedingt – genau deshalb kann ein schnelles Ergebnis mit einem schlechten Erlebnis bei Calls und Spielen einhergehen. Es lohnt sich also, auch Ping und Jitter zu beachten und nicht nur die Mbit/s-Zahl. Auf unserer Seite [So funktioniert es](/de/how-it-works) erklären wir, wie jeder Messwert ermittelt wird.

## Fazit

Jitter und Paketverlust erklären die frustrierenden Fälle, in denen Ihr Internet „schnell“ ist, Calls aber abbrechen und Spiele ruckeln. Streben Sie einen Jitter unter 30 ms (idealerweise unter 10 ms) und 0 % Paketverlust an, und testen Sie sowohl über WLAN als auch über Ethernet, um herauszufinden, wo die Probleme beginnen.

Die meisten Probleme im Heimnetz gehen auf WLAN-Störungen oder eine ausgelastete Verbindung zurück – beides können Sie selbst beheben. [Prüfen Sie jetzt Ihren Ping und Jitter](/de) mit einem kurzen Test, arbeiten Sie dann die oben genannten Lösungen ab und wenden Sie sich mit Ihren Messwerten an Ihren Anbieter, falls das Problem auch bei einer Kabelverbindung bestehen bleibt.
