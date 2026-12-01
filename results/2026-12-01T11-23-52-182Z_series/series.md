# Skalierungsreihe und Sättigungstest

Erzeugt: 2026-12-01T11:23:52.182Z. Beschreibende Auswertung ohne Signifikanztests. Jeder Wert ist der Median über alle gemessenen Läufe einer Stufe, auch über ungültige, weil in diesen Phasen gerade Ausfälle zum Ergebnis gehören.

## Skalierungsreihe

Kapazitätsgrenze: kleinste Clientzahl, bei der im Median weniger als 99.0 % der Clients bedient werden.

| Zelle | Kapazitätsgrenze (Clients) | Kampagne |
|---|---|---|
| node-express-sse | nicht erreicht | 2026-11-30T19-41-25-700Z_scaling-node-express-sse |
| node-express-sse-queue | nicht erreicht | 2026-11-30T22-47-15-542Z_scaling-node-express-sse-queue |
| node-express-ws | nicht erreicht | 2026-11-30T19-04-32-635Z_scaling-node-express-ws |
| node-minimal-sse | nicht erreicht | 2026-11-30T17-13-31-423Z_scaling-node-minimal-sse |
| node-minimal-ws | nicht erreicht | 2026-11-30T20-18-12-808Z_scaling-node-minimal-ws |
| php-laravel-sse | 750 | 2026-11-30T17-50-24-466Z_scaling-php-laravel-sse |
| php-laravel-sse-queue | 750 | 2026-11-30T21-32-18-529Z_scaling-php-laravel-sse-queue |
| php-laravel-ws | nicht erreicht | 2026-11-30T18-27-45-587Z_scaling-php-laravel-ws |
| php-minimal-sse | 750 | 2026-11-30T20-55-06-095Z_scaling-php-minimal-sse |
| php-minimal-ws | nicht erreicht | 2026-11-30T22-10-33-338Z_scaling-php-minimal-ws |

### node-express-sse

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.6 | 1.64 | 2.0 | 0.00 | 60 |
| 50 | 100.0 % | 2.1 | 2.67 | 4.0 | 0.00 | 61 |
| 100 | 100.0 % | 2.0 | 3.48 | 5.0 | 0.00 | 63 |
| 250 | 100.0 % | 2.0 | 6.62 | 11.0 | 0.01 | 69 |
| 500 | 100.0 % | 1.8 | 11.60 | 20.0 | 0.02 | 74 |
| 750 | 100.0 % | 1.9 | 16.11 | 29.0 | 0.03 | 97 |
| 1000 | 100.0 % | 2.2 | 24.45 | 46.0 | 0.05 | 106 |

### node-express-sse-queue

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.9 | 3.01 | 4.0 | 0.00 | 94 |
| 50 | 100.0 % | 2.0 | 3.89 | 5.0 | 0.01 | 96 |
| 100 | 100.0 % | 2.0 | 4.68 | 7.0 | 0.01 | 102 |
| 250 | 100.0 % | 2.0 | 7.63 | 12.0 | 0.01 | 106 |
| 500 | 100.0 % | 1.9 | 13.80 | 24.0 | 0.03 | 113 |
| 750 | 100.0 % | 1.9 | 17.37 | 30.0 | 0.03 | 135 |
| 1000 | 100.0 % | 2.1 | 22.49 | 40.0 | 0.05 | 146 |

### node-express-ws

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.4 | 1.57 | 2.0 | 0.00 | 56 |
| 50 | 100.0 % | 2.0 | 2.69 | 4.0 | 0.00 | 57 |
| 100 | 100.0 % | 2.2 | 3.73 | 6.0 | 0.00 | 59 |
| 250 | 100.0 % | 1.9 | 6.26 | 10.0 | 0.01 | 63 |
| 500 | 100.0 % | 1.7 | 10.63 | 19.0 | 0.02 | 67 |
| 750 | 100.0 % | 1.8 | 15.11 | 28.0 | 0.03 | 71 |
| 1000 | 100.0 % | 1.8 | 19.68 | 36.0 | 0.04 | 74 |

### node-minimal-sse

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.4 | 1.57 | 2.0 | 0.00 | 59 |
| 50 | 100.0 % | 1.9 | 2.39 | 4.0 | 0.00 | 59 |
| 100 | 100.0 % | 2.0 | 3.70 | 6.0 | 0.00 | 62 |
| 250 | 100.0 % | 1.9 | 6.29 | 10.0 | 0.01 | 68 |
| 500 | 100.0 % | 1.8 | 11.16 | 19.0 | 0.02 | 72 |
| 750 | 100.0 % | 1.9 | 15.40 | 27.0 | 0.03 | 84 |
| 1000 | 100.0 % | 1.9 | 20.05 | 36.0 | 0.04 | 101 |

### node-minimal-ws

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.7 | 1.55 | 2.0 | 0.00 | 56 |
| 50 | 100.0 % | 1.9 | 2.54 | 4.0 | 0.00 | 56 |
| 100 | 100.0 % | 1.8 | 3.49 | 5.0 | 0.00 | 58 |
| 250 | 100.0 % | 1.8 | 6.16 | 10.0 | 0.01 | 62 |
| 500 | 100.0 % | 1.7 | 10.53 | 19.0 | 0.02 | 66 |
| 750 | 100.0 % | 1.8 | 19.10 | 35.0 | 0.04 | 69 |
| 1000 | 100.0 % | 1.8 | 19.85 | 36.0 | 0.04 | 73 |

### php-laravel-sse

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 8.7 | 1.52 | 2.0 | 0.00 | 1081 |
| 50 | 100.0 % | 7.9 | 2.51 | 4.0 | 0.01 | 1084 |
| 100 | 100.0 % | 7.9 | 3.76 | 6.0 | 0.01 | 1090 |
| 250 | 100.0 % | 7.7 | 5.80 | 9.0 | 0.03 | 1094 |
| 500 | 100.0 % | 7.6 | 9.43 | 16.0 | 0.07 | 1099 |
| 750 | 73.3 % | 18439.5 | 10.42 | 18.0 | 0.09 | 1103 |
| 1000 | 55.0 % | 31349.3 | 10.43 | 18.0 | 0.12 | 1106 |

### php-laravel-sse-queue

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 8.7 | 3.02 | 3.0 | 0.00 | 1115 |
| 50 | 100.0 % | 7.9 | 4.07 | 5.0 | 0.01 | 1118 |
| 100 | 100.0 % | 7.8 | 4.98 | 7.0 | 0.02 | 1121 |
| 250 | 100.0 % | 7.7 | 7.56 | 12.0 | 0.04 | 1124 |
| 500 | 100.0 % | 7.5 | 11.76 | 19.0 | 0.07 | 1129 |
| 750 | 73.3 % | 18261.0 | 12.15 | 21.0 | 0.10 | 1133 |
| 1000 | 55.0 % | 31324.6 | 12.93 | 23.0 | 0.12 | 1135 |

### php-laravel-ws

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 3.0 | 3.55 | 4.0 | 0.00 | 103 |
| 50 | 100.0 % | 2.3 | 4.89 | 6.0 | 0.00 | 102 |
| 100 | 100.0 % | 2.4 | 5.46 | 8.0 | 0.01 | 103 |
| 250 | 100.0 % | 2.4 | 9.09 | 11.0 | 0.01 | 103 |
| 500 | 100.0 % | 2.4 | 13.20 | 16.0 | 0.02 | 106 |
| 750 | 100.0 % | 2.7 | 16.69 | 21.0 | 0.04 | 113 |
| 1000 | 100.0 % | 3.1 | 23.59 | 37.0 | 0.07 | 120 |

### php-minimal-sse

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.7 | 1.45 | 2.0 | 0.00 | 389 |
| 50 | 100.0 % | 2.3 | 2.54 | 4.0 | 0.00 | 392 |
| 100 | 100.0 % | 2.3 | 3.61 | 6.0 | 0.01 | 398 |
| 250 | 100.0 % | 2.2 | 5.87 | 9.0 | 0.02 | 400 |
| 500 | 100.0 % | 2.0 | 9.36 | 16.0 | 0.03 | 405 |
| 750 | 73.3 % | 18182.2 | 10.16 | 18.0 | 0.04 | 408 |
| 1000 | 55.0 % | 30880.1 | 10.09 | 17.0 | 0.04 | 408 |

### php-minimal-ws

| Clients | bedient | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Latenz p95 (ms) | CPU (Kerne) | Working Set gesamt (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 2.4 | 1.54 | 2.0 | 0.00 | 49 |
| 50 | 100.0 % | 1.9 | 2.18 | 3.0 | 0.00 | 49 |
| 100 | 100.0 % | 2.1 | 3.82 | 5.0 | 0.00 | 49 |
| 250 | 100.0 % | 2.0 | 6.69 | 9.0 | 0.01 | 50 |
| 500 | 100.0 % | 2.1 | 9.25 | 12.0 | 0.01 | 51 |
| 750 | 100.0 % | 2.3 | 13.37 | 23.0 | 0.02 | 56 |
| 1000 | 100.0 % | 2.6 | 15.46 | 21.0 | 0.04 | 62 |

## Sättigungstest

Eine Stufe ist bestanden, wenn im Median ihrer Läufe alle fünf Bedingungen gelten (DECISIONS.md 5.17).

1. Zustellung mindestens 99.0 % der Events zwischen dem ersten und dem letzten empfangenen Event eines Clients.
2. p95-Latenz höchstens 1000 ms.
3. Senderate der Quelle mindestens 99.0 % der eingestellten Rate.
4. Mindestens 99.0 % der Clients bedient, also mit mindestens einem Event im Messfenster.
5. Gesamtzustellung mindestens 99.0 %, also alle empfangenen Events geteilt durch Clients × gemessene Senderate × Haltezeit.

War der Lastgenerator im Median mehr als 80.0 % ausgelastet oder ist seine Auslastung unbekannt, ist die Stufe nicht auswertbar. Die höchste nachhaltige Rate ist die höchste Stufe, bis zu der jede Stufe bestanden ist. „≥ … (Lastgenerator)“ heißt, dass die Reihe an einer nicht auswertbaren Stufe endete und die Grenze mindestens dort liegt. „≥ … (höchste Stufe)“ heißt, dass alle Stufen bestanden sind. „≥ …, … wegen zu niedriger Senderate nicht eindeutig bewertbar“ heißt, dass an der nächsten Stufe allein die Senderate der Quelle unter 99 % lag und alle anderen Bedingungen erfüllt waren (DECISIONS.md 5.17).

**Einstufung.** Jeder Wert ist die höchste vollständig bestandene Teststufe nach den Kriterien oben. Er ist keine nachgewiesene technische Grenze, die echte Grenze liegt zwischen ihm und der nächsten getesteten Stufe oder darüber.

| Zelle | höchste bestandene Teststufe (Events/s) | Senderate an der Stufe, an der die Reihe endete | Kampagne |
|---|---|---|---|
| node-express-sse | ≥ 1000 (höchste Stufe) | – | 2026-11-30T14-04-08-804Z_saturation-node-express-sse |
| node-express-sse-queue | 700 | 100.0 % bei 1000 | 2026-11-30T15-37-50-792Z_saturation-node-express-sse-queue |
| node-express-ws | 500 | 100.0 % bei 700 | 2026-11-30T09-23-30-824Z_saturation-node-express-ws |
| node-minimal-sse | ≥ 1000 (höchste Stufe) | – | 2026-11-30T11-43-35-210Z_saturation-node-minimal-sse |
| node-minimal-ws | 500 | 100.0 % bei 700 | 2026-11-30T13-17-23-568Z_saturation-node-minimal-ws |
| php-laravel-sse | ≥ 1000 (höchste Stufe) | – | 2026-11-30T10-10-14-742Z_saturation-php-laravel-sse |
| php-laravel-sse-queue | 200 | 100.0 % bei 300 | 2026-11-30T16-24-49-464Z_saturation-php-laravel-sse-queue |
| php-laravel-ws | 400 | 100.0 % bei 500 | 2026-11-30T12-30-20-675Z_saturation-php-laravel-ws |
| php-minimal-sse | ≥ 1000 (höchste Stufe) | – | 2026-11-30T14-50-58-136Z_saturation-php-minimal-sse |
| php-minimal-ws | ≥ 1000 (höchste Stufe) | – | 2026-11-30T10-56-59-639Z_saturation-php-minimal-ws |

### node-express-sse

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 1.2 % | 0.02 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 5.4 % | 0.09 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 13.2 % | 0.16 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 25.2 % | 0.32 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 34.9 % | 0.49 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 31.6 % | 0.65 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 22.0 % | 0.81 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 21.2 % | 0.91 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 28.1 % | 0.95 | bestanden |

### node-express-sse-queue

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 2.4 % | 0.04 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 6.8 % | 0.16 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 14.3 % | 0.30 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 26.2 % | 0.62 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 34.9 % | 0.91 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 14.4 % | 1.26 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 16.5 % | 1.46 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 9.0 | 20.2 % | 1.53 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 71.5 % | 43932.0 | 20.8 % | 1.46 | nicht bestanden (p95-Latenz, Gesamtzustellung) |

### node-express-ws

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 0.8 % | 0.02 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 6.9 % | 0.08 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 11.5 % | 0.16 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 24.2 % | 0.32 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 35.3 % | 0.48 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 23.7 % | 0.62 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 109.0 | 16.6 % | 0.86 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 88.4 % | 7181.0 | 18.5 % | 0.96 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 1000 | 100.0 % | 96.0 % | 100.0 % | 64.2 % | 19240.0 | 19.2 % | 0.96 | nicht bestanden (p95-Latenz, bediente Clients, Gesamtzustellung) |

### node-minimal-sse

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 0.9 % | 0.02 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 3.0 % | 0.08 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 13.3 % | 0.16 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 24.5 % | 0.32 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 35.4 % | 0.51 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 26.7 % | 0.66 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 15.8 % | 0.82 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 21.2 % | 0.91 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 26.6 % | 0.95 | bestanden |

### node-minimal-ws

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 1.3 % | 0.02 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 10.1 % | 0.08 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 11.2 % | 0.15 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 2.0 | 23.7 % | 0.29 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 2.0 | 34.6 % | 0.44 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 39.7 % | 0.59 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 20.9 % | 0.84 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 92.5 % | 5267.0 | 19.4 % | 0.95 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 69.8 % | 18375.0 | 21.6 % | 0.96 | nicht bestanden (p95-Latenz, Gesamtzustellung) |

### php-laravel-sse

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 1.8 % | 0.03 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 4.9 % | 0.15 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 10.9 % | 0.29 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 2.0 | 25.6 % | 0.58 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 37.1 % | 0.86 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 36.6 % | 1.14 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 23.4 % | 1.40 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 22.9 % | 1.83 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 30.5 % | 1.68 | bestanden |

### php-laravel-sse-queue

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 2.7 % | 0.06 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 1.5 % | 0.26 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 7.9 % | 0.53 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 23.3 % | 1.06 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 93.8 % | 3799.0 | 36.6 % | 1.49 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 400 | 100.0 % | 100.0 % | 100.0 % | 70.1 % | 54512.9 | 37.1 % | 1.51 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 500 | 100.0 % | 100.0 % | 100.0 % | 56.2 % | 139463.0 | 34.2 % | 1.51 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 700 | 71.4 % | 100.0 % | 100.0 % | 55.5 % | 256016.0 | 37.3 % | 1.50 | nicht bestanden (p95-Latenz, Senderate, Gesamtzustellung) |
| 1000 | 70.0 % | 100.0 % | 100.0 % | 39.4 % | 423605.2 | 19.6 % | 1.51 | nicht bestanden (p95-Latenz, Senderate, Gesamtzustellung) |

### php-laravel-ws

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 0.8 % | 0.03 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 7.4 % | 0.15 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 5.0 | 15.9 % | 0.29 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 33.0 | 20.2 % | 0.50 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 23.0 | 30.7 % | 0.75 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 20.0 | 37.8 % | 0.99 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 83.3 % | 28828.0 | 38.6 % | 1.05 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 700 | 100.0 % | 100.0 % | 100.0 % | 59.4 % | 111413.0 | 39.3 % | 1.05 | nicht bestanden (p95-Latenz, Gesamtzustellung) |
| 1000 | 85.0 % | 100.0 % | 100.0 % | 49.0 % | 227161.0 | 39.6 % | 1.05 | nicht bestanden (p95-Latenz, Senderate, Gesamtzustellung) |

### php-minimal-sse

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 2.1 % | 0.03 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 2.4 % | 0.15 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 12.9 % | 0.30 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 2.0 | 25.1 % | 0.61 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 36.0 % | 0.90 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 38.5 % | 1.19 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 14.0 % | 1.45 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 4.0 | 23.0 % | 1.87 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 6.0 | 32.7 % | 1.85 | bestanden |

### php-minimal-ws

| Rate (Events/s) | Senderate | bedient | Zustellung | Gesamtzustellung | Latenz p95 (ms) | Lastgenerator | CPU (Kerne) | Ergebnis |
|---|---|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 0.8 % | 0.01 | bestanden |
| 50 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 3.4 % | 0.03 | bestanden |
| 100 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 10.5 % | 0.06 | bestanden |
| 200 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 25.9 % | 0.12 | bestanden |
| 300 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 35.9 % | 0.18 | bestanden |
| 400 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 43.4 % | 0.24 | bestanden |
| 500 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 46.5 % | 0.29 | bestanden |
| 700 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 3.0 | 42.0 % | 0.40 | bestanden |
| 1000 | 100.0 % | 100.0 % | 100.0 % | 100.0 % | 2.0 | 32.5 % | 0.53 | bestanden |

## Ansturm

Alle Clients verbinden sich im selben Moment, etwa nach einem Neustart des Servers. Jede Zelle wird einzeln gemessen. Die Speicherspitze laut Kernel ist der größte Höchstwert über die Läufe, als Summe über die Container der Zelle. Läufe, in denen der Kernel einen Container wegen Speichermangels beendete, liefern keine Speicherspitze. Die Spalte zeigt dann den Höchstwert der übrigen Läufe.

| Zelle | Clients | gültig | rechtzeitig verbunden | bedient (Median, Minimum) | Verbindungsaufbau (ms) | Latenz Mittel (ms) | Speicherspitze laut Kernel (MiB) | Gründe ungültiger Läufe |
|---|---|---|---|---|---|---|---|---|
| node-express-sse | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 132.6 | 11.63 | 73 | – |
| node-express-sse-queue | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 121.5 | 13.14 | 137 | – |
| node-express-ws | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 118.9 | 11.46 | 72 | – |
| node-minimal-sse | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 104.6 | 11.47 | 73 | – |
| node-minimal-ws | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 113.3 | 10.25 | 70 | – |
| php-laravel-sse | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 3231.2 | 9.60 | 1355 | – |
| php-laravel-sse-queue | 500 | 1/3 | 4.4 % | 0.0 %, 0.0 % | 31315.7 | 12.15 | 1373 | sut_container_failed:php-laravel-fpm-queue(OOM),php-laravel-queue-worker(OOM) (2) |
| php-laravel-ws | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 197.9 | 13.60 | 78 | – |
| php-minimal-sse | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 120.2 | 9.50 | 347 | – |
| php-minimal-ws | 500 | 3/3 | 100.0 % | 100.0 %, 100.0 % | 62.9 | 9.19 | 23 | – |

## SSE und WebSocket im Vergleich

Gleiche Sprache und Variante, unterschiedlicher Transport. Beschreibend, da die Zellen in getrennten Kampagnen gemessen werden. Gepaarte Tests zum Transport enthalten nur die Vergleiche 12 und 13 der Hauptmessung (evaluation.md).

| Variante | Kapazitätsgrenze SSE | Kapazitätsgrenze WS | höchste bestandene Teststufe SSE (Events/s) | höchste bestandene Teststufe WS (Events/s) |
|---|---|---|---|---|
| node-express | nicht erreicht | nicht erreicht | ≥ 1000 (höchste Stufe) | 500 |
| node-minimal | nicht erreicht | nicht erreicht | ≥ 1000 (höchste Stufe) | 500 |
| php-laravel | 750 | nicht erreicht | ≥ 1000 (höchste Stufe) | 400 |
| php-minimal | 750 | nicht erreicht | ≥ 1000 (höchste Stufe) | ≥ 1000 (höchste Stufe) |

„–" bedeutet: nicht gemessen.

### node-express: SSE gegen WS je Clientzahl

| Clients | bedient SSE | bedient WS | Latenz SSE (ms) | Latenz WS (ms) | Working Set SSE (MiB) | Working Set WS (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 1.64 | 1.57 | 60 | 56 |
| 50 | 100.0 % | 100.0 % | 2.67 | 2.69 | 61 | 57 |
| 100 | 100.0 % | 100.0 % | 3.48 | 3.73 | 63 | 59 |
| 250 | 100.0 % | 100.0 % | 6.62 | 6.26 | 69 | 63 |
| 500 | 100.0 % | 100.0 % | 11.60 | 10.63 | 74 | 67 |
| 750 | 100.0 % | 100.0 % | 16.11 | 15.11 | 97 | 71 |
| 1000 | 100.0 % | 100.0 % | 24.45 | 19.68 | 106 | 74 |

### node-minimal: SSE gegen WS je Clientzahl

| Clients | bedient SSE | bedient WS | Latenz SSE (ms) | Latenz WS (ms) | Working Set SSE (MiB) | Working Set WS (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 1.57 | 1.55 | 59 | 56 |
| 50 | 100.0 % | 100.0 % | 2.39 | 2.54 | 59 | 56 |
| 100 | 100.0 % | 100.0 % | 3.70 | 3.49 | 62 | 58 |
| 250 | 100.0 % | 100.0 % | 6.29 | 6.16 | 68 | 62 |
| 500 | 100.0 % | 100.0 % | 11.16 | 10.53 | 72 | 66 |
| 750 | 100.0 % | 100.0 % | 15.40 | 19.10 | 84 | 69 |
| 1000 | 100.0 % | 100.0 % | 20.05 | 19.85 | 101 | 73 |

### php-laravel: SSE gegen WS je Clientzahl

| Clients | bedient SSE | bedient WS | Latenz SSE (ms) | Latenz WS (ms) | Working Set SSE (MiB) | Working Set WS (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 1.52 | 3.55 | 1081 | 103 |
| 50 | 100.0 % | 100.0 % | 2.51 | 4.89 | 1084 | 102 |
| 100 | 100.0 % | 100.0 % | 3.76 | 5.46 | 1090 | 103 |
| 250 | 100.0 % | 100.0 % | 5.80 | 9.09 | 1094 | 103 |
| 500 | 100.0 % | 100.0 % | 9.43 | 13.20 | 1099 | 106 |
| 750 | 73.3 % | 100.0 % | 10.42 | 16.69 | 1103 | 113 |
| 1000 | 55.0 % | 100.0 % | 10.43 | 23.59 | 1106 | 120 |

### php-minimal: SSE gegen WS je Clientzahl

| Clients | bedient SSE | bedient WS | Latenz SSE (ms) | Latenz WS (ms) | Working Set SSE (MiB) | Working Set WS (MiB) |
|---|---|---|---|---|---|---|
| 10 | 100.0 % | 100.0 % | 1.45 | 1.54 | 389 | 49 |
| 50 | 100.0 % | 100.0 % | 2.54 | 2.18 | 392 | 49 |
| 100 | 100.0 % | 100.0 % | 3.61 | 3.82 | 398 | 49 |
| 250 | 100.0 % | 100.0 % | 5.87 | 6.69 | 400 | 50 |
| 500 | 100.0 % | 100.0 % | 9.36 | 9.25 | 405 | 51 |
| 750 | 73.3 % | 100.0 % | 10.16 | 13.37 | 408 | 56 |
| 1000 | 55.0 % | 100.0 % | 10.09 | 15.46 | 408 | 62 |
