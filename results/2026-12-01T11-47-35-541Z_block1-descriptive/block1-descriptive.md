# Beschreibende Auswertung von Block 1

Erzeugt am 2026-12-01T11:47:35.250Z mit `tools/orchestrate/descriptive.js` aus den Laufprotokollen. Nur beschreibend, ohne Tests. Tests und Bewertung der Hypothesen stehen in `evaluation.md`.

Werte je Variante und Laststufe über alle gültigen gewerteten Läufe von Block 1. Eine Variante, die in mehreren Vergleichen vorkommt, geht mit allen ihren Läufen ein. Perzentile nach der Methode des nächsten Rangs wie in `stats.js`.

## a) Verteilung der Lauf-Werte

### Latenz, Mittel je Lauf (ms)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 1.524 | 1.525 | 1.672 | 1.725 |
| node-express-sse | medium | 270 | 2.500 | 2.507 | 2.686 | 2.776 |
| node-express-sse | stress | 270 | 11.690 | 11.905 | 14.108 | 14.243 |
| node-express-sse-queue | baseline | 180 | 2.452 | 2.449 | 2.610 | 2.753 |
| node-express-sse-queue | medium | 180 | 3.633 | 3.633 | 3.794 | 3.874 |
| node-express-sse-queue | stress | 180 | 12.262 | 12.644 | 14.344 | 14.652 |
| node-express-ws | baseline | 180 | 1.504 | 1.518 | 1.663 | 1.745 |
| node-express-ws | medium | 180 | 2.459 | 2.470 | 2.618 | 2.657 |
| node-express-ws | stress | 180 | 10.858 | 11.133 | 13.054 | 13.299 |
| node-minimal-sse | baseline | 270 | 1.467 | 1.464 | 1.583 | 1.657 |
| node-minimal-sse | medium | 270 | 2.465 | 2.472 | 2.609 | 2.684 |
| node-minimal-sse | stress | 270 | 10.939 | 11.277 | 13.195 | 13.498 |
| node-minimal-ws | baseline | 270 | 1.450 | 1.448 | 1.585 | 1.673 |
| node-minimal-ws | medium | 270 | 2.450 | 2.453 | 2.595 | 2.659 |
| node-minimal-ws | stress | 270 | 10.517 | 11.003 | 12.975 | 13.064 |
| php-laravel-sse | baseline | 270 | 1.484 | 1.490 | 1.625 | 1.747 |
| php-laravel-sse | medium | 270 | 2.449 | 2.447 | 2.615 | 2.677 |
| php-laravel-sse | stress | 270 | 9.720 | 9.738 | 10.185 | 10.444 |
| php-laravel-sse-queue | baseline | 180 | 3.082 | 3.132 | 3.503 | 3.722 |
| php-laravel-sse-queue | medium | 180 | 3.992 | 3.996 | 4.385 | 4.488 |
| php-laravel-sse-queue | stress | 180 | 11.237 | 11.284 | 11.865 | 12.109 |
| php-laravel-ws | baseline | 180 | 3.588 | 3.575 | 3.697 | 3.783 |
| php-laravel-ws | medium | 180 | 4.518 | 4.514 | 4.776 | 4.797 |
| php-laravel-ws | stress | 180 | 13.264 | 13.271 | 13.659 | 13.755 |
| php-minimal-sse | baseline | 270 | 1.487 | 1.487 | 1.603 | 1.662 |
| php-minimal-sse | medium | 270 | 2.410 | 2.409 | 2.515 | 2.554 |
| php-minimal-sse | stress | 270 | 9.576 | 9.608 | 9.938 | 10.095 |
| php-minimal-ws | baseline | 270 | 1.519 | 1.514 | 1.647 | 1.693 |
| php-minimal-ws | medium | 270 | 2.488 | 2.421 | 2.646 | 2.743 |
| php-minimal-ws | stress | 270 | 9.352 | 9.466 | 10.182 | 10.376 |

### Verbindungsaufbau, Mittel je Lauf (ms)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 2.60 | 2.57 | 2.90 | 3.00 |
| node-express-sse | medium | 270 | 1.98 | 2.00 | 2.28 | 2.46 |
| node-express-sse | stress | 270 | 1.81 | 1.82 | 1.92 | 1.95 |
| node-express-sse-queue | baseline | 180 | 2.60 | 2.57 | 2.80 | 3.00 |
| node-express-sse-queue | medium | 180 | 2.06 | 2.08 | 2.34 | 2.54 |
| node-express-sse-queue | stress | 180 | 1.82 | 1.82 | 1.92 | 1.97 |
| node-express-ws | baseline | 180 | 2.50 | 2.47 | 2.80 | 2.80 |
| node-express-ws | medium | 180 | 1.94 | 1.95 | 2.20 | 2.34 |
| node-express-ws | stress | 180 | 1.70 | 1.70 | 1.79 | 1.83 |
| node-minimal-sse | baseline | 270 | 2.50 | 2.48 | 2.80 | 2.90 |
| node-minimal-sse | medium | 270 | 1.96 | 2.00 | 2.28 | 2.40 |
| node-minimal-sse | stress | 270 | 1.77 | 1.78 | 1.87 | 1.95 |
| node-minimal-ws | baseline | 270 | 2.50 | 2.45 | 2.70 | 2.90 |
| node-minimal-ws | medium | 270 | 1.92 | 1.95 | 2.20 | 2.30 |
| node-minimal-ws | stress | 270 | 1.72 | 1.71 | 1.81 | 1.83 |
| php-laravel-sse | baseline | 270 | 8.70 | 8.72 | 9.00 | 9.30 |
| php-laravel-sse | medium | 270 | 7.69 | 7.69 | 7.88 | 7.98 |
| php-laravel-sse | stress | 270 | 7.38 | 7.39 | 7.48 | 7.53 |
| php-laravel-sse-queue | baseline | 180 | 8.80 | 8.77 | 9.10 | 9.50 |
| php-laravel-sse-queue | medium | 180 | 7.78 | 7.75 | 7.94 | 8.04 |
| php-laravel-sse-queue | stress | 180 | 7.42 | 7.42 | 7.51 | 7.57 |
| php-laravel-ws | baseline | 180 | 2.80 | 2.84 | 3.10 | 3.30 |
| php-laravel-ws | medium | 180 | 2.34 | 2.35 | 2.50 | 2.76 |
| php-laravel-ws | stress | 180 | 2.43 | 2.43 | 2.50 | 2.55 |
| php-minimal-sse | baseline | 270 | 2.70 | 2.69 | 3.00 | 3.10 |
| php-minimal-sse | medium | 270 | 2.22 | 2.24 | 2.46 | 2.68 |
| php-minimal-sse | stress | 270 | 2.01 | 2.02 | 2.10 | 2.14 |
| php-minimal-ws | baseline | 270 | 2.50 | 2.53 | 2.80 | 2.90 |
| php-minimal-ws | medium | 270 | 2.02 | 2.06 | 2.36 | 2.54 |
| php-minimal-ws | stress | 270 | 2.10 | 2.10 | 2.18 | 2.22 |

### CPU-Zeit von Variante und Redis (s)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 0.133 | 0.135 | 0.154 | 0.161 |
| node-express-sse | medium | 270 | 0.264 | 0.268 | 0.304 | 0.328 |
| node-express-sse | stress | 270 | 1.691 | 1.738 | 2.051 | 2.091 |
| node-express-sse-queue | baseline | 180 | 0.286 | 0.290 | 0.314 | 0.337 |
| node-express-sse-queue | medium | 180 | 0.466 | 0.473 | 0.526 | 0.564 |
| node-express-sse-queue | stress | 180 | 1.840 | 1.887 | 2.165 | 2.199 |
| node-express-ws | baseline | 180 | 0.136 | 0.138 | 0.157 | 0.168 |
| node-express-ws | medium | 180 | 0.275 | 0.276 | 0.311 | 0.331 |
| node-express-ws | stress | 180 | 1.602 | 1.652 | 1.948 | 2.017 |
| node-minimal-sse | baseline | 270 | 0.128 | 0.130 | 0.146 | 0.157 |
| node-minimal-sse | medium | 270 | 0.256 | 0.263 | 0.294 | 0.315 |
| node-minimal-sse | stress | 270 | 1.607 | 1.655 | 1.947 | 1.996 |
| node-minimal-ws | baseline | 270 | 0.131 | 0.133 | 0.147 | 0.154 |
| node-minimal-ws | medium | 270 | 0.256 | 0.260 | 0.293 | 0.302 |
| node-minimal-ws | stress | 270 | 1.583 | 1.647 | 1.947 | 1.982 |
| php-laravel-sse | baseline | 270 | 0.212 | 0.213 | 0.223 | 0.228 |
| php-laravel-sse | medium | 270 | 0.659 | 0.659 | 0.671 | 0.680 |
| php-laravel-sse | stress | 270 | 5.649 | 5.652 | 5.694 | 5.723 |
| php-laravel-sse-queue | baseline | 180 | 0.401 | 0.402 | 0.412 | 0.425 |
| php-laravel-sse-queue | medium | 180 | 0.861 | 0.862 | 0.873 | 0.887 |
| php-laravel-sse-queue | stress | 180 | 5.937 | 5.938 | 5.978 | 6.012 |
| php-laravel-ws | baseline | 180 | 0.280 | 0.280 | 0.289 | 0.302 |
| php-laravel-ws | medium | 180 | 0.394 | 0.395 | 0.407 | 0.421 |
| php-laravel-ws | stress | 180 | 1.927 | 1.970 | 2.196 | 2.223 |
| php-minimal-sse | baseline | 270 | 0.154 | 0.154 | 0.159 | 0.174 |
| php-minimal-sse | medium | 270 | 0.401 | 0.402 | 0.412 | 0.424 |
| php-minimal-sse | stress | 270 | 3.157 | 3.157 | 3.195 | 3.205 |
| php-minimal-ws | baseline | 270 | 0.116 | 0.117 | 0.128 | 0.132 |
| php-minimal-ws | medium | 270 | 0.193 | 0.195 | 0.218 | 0.225 |
| php-minimal-ws | stress | 270 | 1.163 | 1.207 | 1.448 | 1.463 |

### Spitze des Working Sets von Variante und Redis (MiB)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 59.1 | 59.2 | 63.6 | 64.5 |
| node-express-sse | medium | 270 | 64.1 | 63.9 | 65.8 | 68.1 |
| node-express-sse | stress | 270 | 74.0 | 73.9 | 75.5 | 76.7 |
| node-express-sse-queue | baseline | 180 | 103.9 | 104.0 | 107.8 | 108.6 |
| node-express-sse-queue | medium | 180 | 105.4 | 104.8 | 107.2 | 107.7 |
| node-express-sse-queue | stress | 180 | 113.0 | 112.9 | 115.8 | 116.6 |
| node-express-ws | baseline | 180 | 54.4 | 54.4 | 56.0 | 56.6 |
| node-express-ws | medium | 180 | 62.0 | 61.3 | 63.3 | 63.9 |
| node-express-ws | stress | 180 | 64.6 | 64.5 | 67.0 | 67.8 |
| node-minimal-sse | baseline | 270 | 57.7 | 59.9 | 67.0 | 67.5 |
| node-minimal-sse | medium | 270 | 63.3 | 59.8 | 68.9 | 69.3 |
| node-minimal-sse | stress | 270 | 71.1 | 71.2 | 74.7 | 75.6 |
| node-minimal-ws | baseline | 270 | 52.7 | 49.4 | 55.1 | 55.5 |
| node-minimal-ws | medium | 270 | 57.7 | 55.1 | 62.3 | 62.9 |
| node-minimal-ws | stress | 270 | 62.2 | 63.0 | 66.6 | 67.4 |
| php-laravel-sse | baseline | 270 | 1096.3 | 1096.5 | 1113.2 | 1115.7 |
| php-laravel-sse | medium | 270 | 1115.9 | 1114.5 | 1132.6 | 1134.2 |
| php-laravel-sse | stress | 270 | 1110.0 | 1120.4 | 1159.9 | 1161.7 |
| php-laravel-sse-queue | baseline | 180 | 1121.9 | 1121.0 | 1132.1 | 1133.9 |
| php-laravel-sse-queue | medium | 180 | 1134.6 | 1134.3 | 1149.0 | 1151.1 |
| php-laravel-sse-queue | stress | 180 | 1143.2 | 1142.2 | 1155.5 | 1156.6 |
| php-laravel-ws | baseline | 180 | 99.7 | 99.7 | 100.5 | 100.7 |
| php-laravel-ws | medium | 180 | 101.0 | 101.1 | 103.0 | 103.1 |
| php-laravel-ws | stress | 180 | 106.1 | 106.1 | 106.8 | 107.1 |
| php-minimal-sse | baseline | 270 | 392.4 | 392.3 | 395.4 | 395.5 |
| php-minimal-sse | medium | 270 | 406.8 | 406.9 | 417.9 | 418.1 |
| php-minimal-sse | stress | 270 | 406.0 | 407.2 | 415.2 | 415.3 |
| php-minimal-ws | baseline | 270 | 44.1 | 40.4 | 44.6 | 44.7 |
| php-minimal-ws | medium | 270 | 45.4 | 45.8 | 47.8 | 47.9 |
| php-minimal-ws | stress | 270 | 47.1 | 48.6 | 52.5 | 52.7 |

### Latenz innerhalb der Läufe (ms)

Median über die Läufe von Median, p95 und p99 der Events eines Laufs.

| Variante | Laststufe | Läufe | Median | p95 | p99 |
|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 2.0 | 2.0 | 2.0 |
| node-express-sse | medium | 270 | 3.0 | 4.0 | 4.0 |
| node-express-sse | stress | 270 | 12.0 | 20.0 | 21.0 |
| node-express-sse-queue | baseline | 180 | 2.0 | 3.0 | 3.0 |
| node-express-sse-queue | medium | 180 | 4.0 | 5.0 | 6.0 |
| node-express-sse-queue | stress | 180 | 12.0 | 21.0 | 22.0 |
| node-express-ws | baseline | 180 | 2.0 | 2.0 | 2.0 |
| node-express-ws | medium | 180 | 2.0 | 4.0 | 4.0 |
| node-express-ws | stress | 180 | 11.0 | 19.0 | 20.0 |
| node-minimal-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| node-minimal-sse | medium | 270 | 2.0 | 4.0 | 4.0 |
| node-minimal-sse | stress | 270 | 11.0 | 19.0 | 20.0 |
| node-minimal-ws | baseline | 270 | 1.0 | 2.0 | 2.0 |
| node-minimal-ws | medium | 270 | 2.0 | 4.0 | 4.0 |
| node-minimal-ws | stress | 270 | 10.0 | 19.0 | 20.0 |
| php-laravel-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| php-laravel-sse | medium | 270 | 2.0 | 4.0 | 4.0 |
| php-laravel-sse | stress | 270 | 9.0 | 17.0 | 18.0 |
| php-laravel-sse-queue | baseline | 180 | 3.0 | 4.0 | 4.0 |
| php-laravel-sse-queue | medium | 180 | 4.0 | 5.0 | 6.0 |
| php-laravel-sse-queue | stress | 180 | 11.0 | 18.0 | 20.0 |
| php-laravel-ws | baseline | 180 | 4.0 | 4.0 | 4.0 |
| php-laravel-ws | medium | 180 | 5.0 | 5.0 | 6.0 |
| php-laravel-ws | stress | 180 | 14.0 | 16.0 | 18.0 |
| php-minimal-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| php-minimal-sse | medium | 270 | 2.0 | 3.0 | 4.0 |
| php-minimal-sse | stress | 270 | 9.0 | 17.0 | 17.0 |
| php-minimal-ws | baseline | 270 | 2.0 | 2.0 | 2.0 |
| php-minimal-ws | medium | 270 | 2.0 | 3.0 | 4.0 |
| php-minimal-ws | stress | 270 | 10.0 | 12.0 | 15.0 |

## b) CPU-Zeit von Variante und Redis

Geschätzte Grundlast je Lauf = Grundlast der cgroup mit neuem Healthcheck (nicht gemessen) mal Dauer des Laufs. Verteilung = CPU-Zeit von Redis minus diese Grundlast. Die Zerlegung nimmt an, dass die Grundlast gleich bleibt und sich zur Arbeit für die Verteilung addiert. Die Bewertung von H8 bleibt davon unberührt.

| Variante | Laststufe | Läufe | CPU Variante (s) | CPU Redis (s) | Anteil Redis | Grundlast Redis (s) | Redis ohne Grundlast (s) | Anteil Redis ohne Grundlast |
|---|---|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 0.048 | 0.084 | 63.8 % | – | – | – |
| node-express-sse | medium | 270 | 0.173 | 0.087 | 33.7 % | – | – | – |
| node-express-sse | stress | 270 | 1.595 | 0.094 | 5.6 % | – | – | – |
| node-express-sse-queue | baseline | 180 | 0.143 | 0.144 | 50.1 % | – | – | – |
| node-express-sse-queue | medium | 180 | 0.315 | 0.152 | 32.5 % | – | – | – |
| node-express-sse-queue | stress | 180 | 1.678 | 0.156 | 8.5 % | – | – | – |
| node-express-ws | baseline | 180 | 0.051 | 0.084 | 61.9 % | – | – | – |
| node-express-ws | medium | 180 | 0.187 | 0.088 | 32.1 % | – | – | – |
| node-express-ws | stress | 180 | 1.506 | 0.095 | 5.9 % | – | – | – |
| node-minimal-sse | baseline | 270 | 0.046 | 0.082 | 63.9 % | – | – | – |
| node-minimal-sse | medium | 270 | 0.169 | 0.086 | 33.6 % | – | – | – |
| node-minimal-sse | stress | 270 | 1.514 | 0.093 | 5.8 % | – | – | – |
| node-minimal-ws | baseline | 270 | 0.048 | 0.082 | 63.0 % | – | – | – |
| node-minimal-ws | medium | 270 | 0.168 | 0.086 | 34.0 % | – | – | – |
| node-minimal-ws | stress | 270 | 1.489 | 0.094 | 5.9 % | – | – | – |
| php-laravel-sse | baseline | 270 | 0.114 | 0.098 | 46.2 % | – | – | – |
| php-laravel-sse | medium | 270 | 0.496 | 0.162 | 24.6 % | – | – | – |
| php-laravel-sse | stress | 270 | 4.850 | 0.796 | 14.1 % | – | – | – |
| php-laravel-sse-queue | baseline | 180 | 0.262 | 0.139 | 34.6 % | – | – | – |
| php-laravel-sse-queue | medium | 180 | 0.658 | 0.202 | 23.5 % | – | – | – |
| php-laravel-sse-queue | stress | 180 | 5.071 | 0.859 | 14.5 % | – | – | – |
| php-laravel-ws | baseline | 180 | 0.193 | 0.086 | 30.9 % | – | – | – |
| php-laravel-ws | medium | 180 | 0.304 | 0.089 | 22.7 % | – | – | – |
| php-laravel-ws | stress | 180 | 1.831 | 0.096 | 4.9 % | – | – | – |
| php-minimal-sse | baseline | 270 | 0.057 | 0.097 | 62.9 % | – | – | – |
| php-minimal-sse | medium | 270 | 0.244 | 0.156 | 39.0 % | – | – | – |
| php-minimal-sse | stress | 270 | 2.396 | 0.757 | 24.0 % | – | – | – |
| php-minimal-ws | baseline | 270 | 0.035 | 0.081 | 70.3 % | – | – | – |
| php-minimal-ws | medium | 270 | 0.105 | 0.086 | 44.8 % | – | – | – |
| php-minimal-ws | stress | 270 | 1.068 | 0.094 | 8.0 % | – | – | – |

## c) Läufe deutlich über den übrigen

Als auffällig gilt ein Lauf, dessen Latenz-Mittel mehr als 1 ms über dem Median derselben Konfiguration in derselben Kampagne liegt. Zum Vergleich steht die Zahl nach dem Kriterium „mehr als 12 % über dem Median“, mit dem DECISIONS.md 5.14 den Befund beschrieben hat. Aufgeführt sind alle Konfigurationen mit mindestens einem solchen Lauf.

| Kampagne | Variante | Position | Partner | Läufe | über +1 ms | über +12 % | Latenz übrige / auffällige (ms) | CPU Variante übrige / auffällige (s) | Laufnummern der auffälligen | Anteil in Drittel 1, 2, 3 |
|---|---|---|---|---|---|---|---|---|---|---|
| b1-c09-baseline | node-express-sse | A | node-express-sse-queue | 90 | 0 | 1 | 1.56 / – | 0.048 / – | – | 0, 0, 0 |
| b1-c11-baseline | node-express-sse-queue | A | php-laravel-sse-queue | 90 | 0 | 2 | 2.44 / – | 0.141 / – | – | 0, 0, 0 |
| b1-c11-baseline | php-laravel-sse-queue | B | node-express-sse-queue | 90 | 0 | 9 | 3.07 / – | 0.262 / – | – | 0, 0, 0 |
| b1-c11-stress | node-express-sse-queue | A | php-laravel-sse-queue | 90 | 17 | 13 | 12.22 / 14.49 | 1.662 / 1.951 | 6, 16, 20, 26, 44, 49, 57, 59, 62, 70, 71, 73, 74, 80, 83, 84, 94 | 4, 5, 8 |
| b1-c01-stress | node-minimal-sse | A | php-minimal-sse | 90 | 20 | 19 | 10.67 / 12.99 | 1.461 / 1.808 | 8, 14, 15, 20, 29, 33, 42, 54, 63, 67, 70, 76, 79, 80, 86, 88, 90, 92, 93, 94 | 6, 3, 11 |
| b1-c03-stress | node-express-sse | A | php-laravel-sse | 90 | 17 | 17 | 11.05 / 13.29 | 1.536 / 1.873 | 6, 7, 8, 11, 21, 30, 32, 36, 40, 42, 46, 50, 69, 84, 89, 93, 94 | 7, 5, 5 |
| b1-c04-stress | node-express-ws | A | php-laravel-ws | 90 | 16 | 13 | 10.89 / 13.18 | 1.514 / 1.832 | 8, 17, 30, 40, 42, 44, 54, 55, 61, 65, 72, 73, 75, 77, 83, 91 | 3, 7, 6 |
| b1-c09-stress | node-express-sse | A | node-express-sse-queue | 90 | 12 | 11 | 11.70 / 14.09 | 1.601 / 1.954 | 18, 22, 42, 51, 52, 53, 58, 70, 71, 75, 84, 86 | 2, 5, 5 |
| b1-c09-stress | node-express-sse-queue | B | node-express-sse | 90 | 26 | 17 | 11.94 / 13.79 | 1.632 / 1.878 | 14, 18, 22, 23, 24, 25, 26, 29, 30, 51, 56, 59, 65, 68, 74, 75, 76, 79, 80, 81, 84, 86, 87, 91, 92, 93 | 9, 4, 13 |
| b1-c05-stress | node-minimal-sse | A | node-express-sse | 90 | 13 | 12 | 11.17 / 13.34 | 1.540 / 1.866 | 16, 22, 28, 30, 35, 46, 47, 49, 55, 60, 61, 74, 78 | 5, 6, 2 |
| b1-c05-stress | node-express-sse | B | node-minimal-sse | 90 | 21 | 19 | 11.70 / 13.94 | 1.591 / 1.927 | 6, 9, 10, 15, 17, 26, 30, 37, 38, 44, 51, 52, 61, 62, 63, 64, 67, 77, 78, 83, 90 | 7, 9, 5 |
| b1-c07-baseline | php-minimal-sse | A | php-laravel-sse | 90 | 0 | 1 | 1.48 / – | 0.056 / – | – | 0, 0, 0 |
| b1-c07-baseline | php-laravel-sse | B | php-minimal-sse | 90 | 0 | 1 | 1.47 / – | 0.113 / – | – | 0, 0, 0 |
| b1-c10-stress | php-laravel-sse-queue | B | php-laravel-sse | 90 | 1 | 0 | 11.26 / 12.32 | 5.073 / 5.035 | 94 | 0, 0, 1 |
| b1-c06-baseline | node-minimal-ws | A | node-express-ws | 90 | 0 | 3 | 1.47 / – | 0.051 / – | – | 0, 0, 0 |
| b1-c06-baseline | node-express-ws | B | node-minimal-ws | 90 | 0 | 7 | 1.49 / – | 0.047 / – | – | 0, 0, 0 |
| b1-c08-medium | php-minimal-ws | A | php-laravel-ws | 90 | 0 | 2 | 2.21 / – | 0.110 / – | – | 0, 0, 0 |
| b1-c12-baseline | node-minimal-sse | A | node-minimal-ws | 90 | 0 | 1 | 1.41 / – | 0.048 / – | – | 0, 0, 0 |
| b1-c12-stress | node-minimal-sse | A | node-minimal-ws | 90 | 17 | 16 | 10.74 / 13.03 | 1.493 / 1.836 | 13, 21, 26, 45, 47, 51, 52, 53, 55, 57, 71, 73, 78, 88, 89, 90, 94 | 3, 7, 7 |
| b1-c12-stress | node-minimal-ws | B | node-minimal-sse | 90 | 29 | 29 | 10.38 / 12.80 | 1.459 / 1.808 | 7, 10, 15, 17, 27, 28, 29, 30, 32, 33, 37, 39, 40, 41, 46, 47, 49, 55, 57, 58, 60, 61, 65, 68, 74, 77, 91, 93, 94 | 10, 13, 6 |
| b1-c10-baseline | php-laravel-sse | A | php-laravel-sse-queue | 90 | 0 | 3 | 1.50 / – | 0.114 / – | – | 0, 0, 0 |
| b1-c10-baseline | php-laravel-sse-queue | B | php-laravel-sse | 90 | 0 | 8 | 3.10 / – | 0.263 / – | – | 0, 0, 0 |
| b1-c05-baseline | node-minimal-sse | A | node-express-sse | 90 | 0 | 1 | 1.49 / – | 0.042 / – | – | 0, 0, 0 |
| b1-c06-stress | node-minimal-ws | A | node-express-ws | 90 | 17 | 16 | 10.47 / 12.91 | 1.464 / 1.817 | 17, 19, 21, 22, 30, 44, 45, 47, 54, 55, 61, 68, 85, 87, 88, 92, 95 | 5, 6, 6 |
| b1-c06-stress | node-express-ws | B | node-minimal-ws | 90 | 19 | 19 | 10.50 / 12.91 | 1.469 / 1.815 | 6, 7, 12, 16, 26, 30, 31, 34, 41, 42, 50, 54, 63, 70, 71, 85, 87, 88, 92 | 8, 5, 6 |
| b1-c02-stress | node-minimal-ws | A | php-minimal-ws | 90 | 15 | 15 | 10.57 / 12.92 | 1.494 / 1.819 | 11, 22, 23, 26, 34, 46, 47, 56, 57, 60, 70, 72, 73, 84, 85 | 5, 5, 5 |
| b1-c02-stress | php-minimal-ws | B | node-minimal-ws | 90 | 1 | 0 | 9.40 / 10.46 | 1.068 / 1.233 | 83 | 0, 0, 1 |
| b1-c03-baseline | node-express-sse | A | php-laravel-sse | 90 | 0 | 1 | 1.52 / – | 0.046 / – | – | 0, 0, 0 |
| b1-c03-baseline | php-laravel-sse | B | node-express-sse | 90 | 0 | 3 | 1.50 / – | 0.114 / – | – | 0, 0, 0 |
| b1-c13-baseline | php-minimal-sse | A | php-minimal-ws | 90 | 0 | 1 | 1.49 / – | 0.057 / – | – | 0, 0, 0 |
| b1-c13-baseline | php-minimal-ws | B | php-minimal-sse | 90 | 0 | 1 | 1.49 / – | 0.033 / – | – | 0, 0, 0 |
| b1-c02-baseline | php-minimal-ws | B | node-minimal-ws | 90 | 0 | 3 | 1.50 / – | 0.034 / – | – | 0, 0, 0 |
| b1-c12-medium | node-minimal-ws | B | node-minimal-sse | 90 | 0 | 1 | 2.44 / – | 0.158 / – | – | 0, 0, 0 |

Weitere Werte der Laufprotokolle, Median der übrigen gegenüber Median der auffälligen Läufe, je Konfiguration mit mindestens 5 auffälligen Läufen. Sie sind Hinweise, keine Ursache.

| Kampagne | Variante | p99 (ms) | Max (ms) | Aufbau (ms) | Working Set (MiB) | CPU Redis (s) | Lastgenerator (%) | Temperatur (°C) | Bytes je s |
|---|---|---|---|---|---|---|---|---|---|
| b1-c11-stress | node-express-sse-queue | 21.00 / 26.00 | 23.00 / 27.00 | 1.81 / 1.81 | 86.43 / 86.86 | 0.16 / 0.16 | 1.08 / 1.01 | 49.60 / 49.05 | 92449.39 / 92437.24 |
| b1-c01-stress | node-minimal-sse | 19.00 / 25.00 | 20.00 / 26.00 | 1.75 / 1.76 | 43.43 / 44.40 | 0.09 / 0.09 | 1.07 / 1.02 | 49.60 / 49.60 | 79163.00 / 79630.87 |
| b1-c03-stress | node-express-sse | 20.00 / 25.00 | 21.00 / 26.00 | 1.80 / 1.85 | 47.30 / 46.90 | 0.09 / 0.09 | 1.04 / 1.00 | 49.05 / 49.05 | 79326.13 / 79318.02 |
| b1-c04-stress | node-express-ws | 20.00 / 25.00 | 21.00 / 26.00 | 1.70 / 1.72 | 39.10 / 39.58 | 0.09 / 0.10 | 0.93 / 0.94 | 49.60 / 49.60 | 74176.99 / 74174.59 |
| b1-c09-stress | node-express-sse | 21.00 / 26.00 | 22.00 / 28.00 | 1.81 / 1.85 | 47.23 / 47.79 | 0.10 / 0.10 | 1.03 / 1.04 | 49.60 / 49.60 | 78469.94 / 78350.54 |
| b1-c09-stress | node-express-sse-queue | 21.00 / 26.00 | 22.00 / 27.00 | 1.82 / 1.84 | 86.21 / 85.71 | 0.15 / 0.15 | 1.07 / 1.03 | 49.60 / 49.60 | 92445.12 / 92813.21 |
| b1-c05-stress | node-minimal-sse | 21.00 / 25.00 | 21.00 / 26.00 | 1.78 / 1.81 | 43.77 / 43.21 | 0.09 / 0.09 | 1.02 / 0.98 | 49.60 / 49.60 | 79163.74 / 79155.36 |
| b1-c05-stress | node-express-sse | 21.00 / 26.00 | 22.00 / 27.00 | 1.80 / 1.80 | 47.38 / 47.10 | 0.09 / 0.09 | 1.03 / 1.01 | 49.60 / 49.60 | 79326.20 / 79321.52 |
| b1-c12-stress | node-minimal-sse | 20.00 / 25.00 | 21.00 / 26.00 | 1.78 / 1.80 | 47.14 / 46.54 | 0.09 / 0.09 | 1.01 / 1.04 | 49.60 / 49.60 | 79164.87 / 79158.82 |
| b1-c12-stress | node-minimal-ws | 19.00 / 25.00 | 20.00 / 26.00 | 1.72 / 1.73 | 39.69 / 39.66 | 0.09 / 0.09 | 0.95 / 0.96 | 49.60 / 49.60 | 74178.31 / 74169.46 |
| b1-c06-stress | node-minimal-ws | 19.00 / 25.00 | 20.00 / 26.00 | 1.70 / 1.73 | 38.54 / 38.33 | 0.09 / 0.09 | 0.97 / 0.94 | 49.60 / 50.15 | 74176.04 / 74174.45 |
| b1-c06-stress | node-express-ws | 20.00 / 25.00 | 20.00 / 26.00 | 1.68 / 1.72 | 40.09 / 40.04 | 0.09 / 0.09 | 0.95 / 0.92 | 49.60 / 49.60 | 74175.80 / 74167.51 |
| b1-c02-stress | node-minimal-ws | 20.00 / 25.00 | 21.00 / 26.00 | 1.72 / 1.73 | 38.99 / 38.74 | 0.09 / 0.09 | 1.04 / 0.97 | 50.15 / 50.15 | 74177.78 / 74171.35 |

Den Zeitpunkt einzelner Events im Messfenster und die Zahl der Prozesse enthalten die Laufprotokolle nicht.

## d) Paare mit Differenz null und Verfahren des Wilcoxon-Tests

Paare mit einer Differenz von genau null verwirft der Wilcoxon-Test (DECISIONS.md 5.8). Bis 50 verbleibende Paare ohne Bindungen gilt der exakte Test, sonst die Normalapproximation.

| Messgröße | Nr. | Laststufe | Paare | davon Differenz null | Verfahren |
|---|---|---|---|---|---|
| latency_mean_ms | 1 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 1 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | medium | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 7 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 7 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 7 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 8 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 8 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 8 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 9 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 9 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 9 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 10 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 10 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 10 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 11 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 11 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 11 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 12 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 12 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 12 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 13 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 13 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 13 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 1 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 1 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 2 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 2 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 3 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 3 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 4 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 4 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 5 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 5 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 6 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 6 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 7 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 7 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 7 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 8 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 8 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 8 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 9 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 9 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 9 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 10 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 10 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 10 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 11 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 11 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 11 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 12 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 12 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 12 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 13 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 13 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| cpu_seconds_total | 13 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 1 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 1 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 2 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 2 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 3 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 3 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 4 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 4 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 5 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 5 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 6 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 6 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 6 | stress | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 7 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 7 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 7 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 8 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 8 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 8 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 9 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 9 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 9 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 10 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 10 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 10 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 11 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 11 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 11 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 12 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 12 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 12 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 13 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 13 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| working_set_peak_bytes_total | 13 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 1 | baseline | 90 | 9 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 1 | medium | 90 | 2 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | baseline | 90 | 6 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | baseline | 90 | 4 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | medium | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | baseline | 90 | 13 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | medium | 90 | 4 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | baseline | 90 | 8 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | medium | 90 | 3 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | baseline | 90 | 5 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | baseline | 90 | 6 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | medium | 90 | 6 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | stress | 90 | 3 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | baseline | 90 | 12 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | medium | 90 | 3 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | baseline | 90 | 11 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | medium | 90 | 3 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | baseline | 90 | 12 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |

## e) Auflösung des Verbindungsaufbaus

`k6/lib/delivery.js` misst die Dauer jeder Verbindung als Differenz zweier Werte von `Date.now()`, also in ganzen Millisekunden. `connect_mean_ms` ist das Mittel über die Clients eines Laufs. Es kann deshalb nur Vielfache von 1 ms geteilt durch die Zahl der Clients annehmen. Der Median der Paardifferenzen liegt bei gerader Paarzahl zwischen zwei solchen Stufen und kann deshalb auch eine halbe Stufe betragen.

| Laststufe | Clients | kleinste Stufe (ms) | Läufe | davon Mittel mal Clients ganzzahlig |
|---|---|---|---|---|
| baseline | 10 | 0.100 | 2340 | 2340 |
| medium | 50 | 0.020 | 2340 | 2340 |
| stress | 500 | 0.002 | 2340 | 2340 |

## f) Messbetrieb

| Größe | Wert |
|---|---|
| Kampagnen | 39 |
| Läufe insgesamt, mit Warm-up | 7410 |
| gewertete Läufe | 7020 |
| davon gültig | 7020 |
| ungültige gewertete Läufe nach Grund | keine |
| Dauer laut Zeitplan, vom ersten Start bis zum letzten Ende | 2026-11-16T14:36:24.972Z bis 2026-11-23T16:28:30.555Z, 169.9 h |
| Zeitplandateien | 2 |
| Unterbrechungen | 2026-11-23T02:38:03.409Z bis 2026-11-23T08:22:08.379Z, 5.7 h, danach offen b1-c02-baseline, b1-c12-medium |
| Dauer ohne Unterbrechungen | 164.1 h |
| höchste Temperatur des Pi | 52.90 °C |
| Drosselstatus | 0x0 |
| höchstes Mittel der Auslastung des Lastgenerators je gewertetem Lauf | 5.94 % |

Kontrollmessungen vom ersten Start bis zum letzten Ende des Zeitplans:

| Kampagne | Zeitraum | gültige Läufe | Haltezeit (s) | Clients | Median des Latenz-Mittels (ms) | Abweichung vom ersten Tag |
|---|---|---|---|---|---|---|
| 2026-11-16T14-36-25-011Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.631 | 0.0 % |
| 2026-11-17T15-58-03-554Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.583 | -1.8 % |
| 2026-11-18T16-33-35-176Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.566 | -2.4 % |
| 2026-11-19T17-24-54-824Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.634 | 0.1 % |
| 2026-11-20T18-08-17-217Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.711 | 3.1 % |
| 2026-11-21T18-51-29-789Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.611 | -0.7 % |
| 2026-11-22T19-19-50-430Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.509 | -4.6 % |
| 2026-11-23T08-10-40-421Z_control-node-minimal-sse | Unterbrechung | 5 | 60 | 50 | 2.593 | -1.4 % |

## g) Schiefe im Pilot

Nachgerechnet aus den Pilotkampagnen (`…_pilot-c<Vergleich>-<Laststufe>`) in `results/run1` für die Begründung des Tests in DECISIONS.md 5.8. Schiefe als drittes standardisiertes Moment.

| Kampagne | Variante | Läufe | Schiefe der Lauf-Werte | Paare | Schiefe der Paardifferenzen |
|---|---|---|---|---|---|
| pilot-c10-baseline | php-laravel-sse | 100 | 0.47 | 100 | 0.76 |
| pilot-c10-baseline | php-laravel-sse-queue | 100 | -1.00 |  |  |
| pilot-c07-baseline | php-minimal-sse | 100 | 0.86 | 100 | 0.09 |
| pilot-c07-baseline | php-laravel-sse | 100 | -0.01 |  |  |
| pilot-c04-medium | node-express-ws | 60 | -0.15 | 60 | -0.04 |
| pilot-c04-medium | php-laravel-ws | 60 | -0.28 |  |  |
| pilot-c07-stress | php-minimal-sse | 40 | 0.79 | 40 | -0.20 |
| pilot-c07-stress | php-laravel-sse | 40 | 0.75 |  |  |
| pilot-c10-medium | php-laravel-sse | 60 | -0.59 | 60 | 0.32 |
| pilot-c10-medium | php-laravel-sse-queue | 60 | 0.30 |  |  |
| pilot-c04-baseline | node-express-ws | 100 | -0.02 | 100 | 1.54 |
| pilot-c04-baseline | php-laravel-ws | 100 | -2.41 |  |  |
| pilot-c07-medium | php-minimal-sse | 60 | -0.01 | 60 | 0.08 |
| pilot-c07-medium | php-laravel-sse | 60 | 0.36 |  |  |
| pilot-c10-stress | php-laravel-sse | 40 | 0.45 | 40 | 0.19 |
| pilot-c10-stress | php-laravel-sse-queue | 40 | 0.21 |  |  |
| pilot-c01-medium | node-minimal-sse | 60 | 0.08 | 60 | -0.04 |
| pilot-c01-medium | php-minimal-sse | 60 | 0.12 |  |  |
| pilot-c01-baseline | node-minimal-sse | 100 | -0.12 | 100 | -0.25 |
| pilot-c01-baseline | php-minimal-sse | 100 | -0.00 |  |  |
| pilot-c04-stress | node-express-ws | 40 | 1.33 | 40 | 0.67 |
| pilot-c04-stress | php-laravel-ws | 40 | 1.13 |  |  |
| pilot-c01-stress | node-minimal-sse | 40 | 0.61 | 40 | 0.47 |
| pilot-c01-stress | php-minimal-sse | 40 | 0.33 |  |  |

Zusammengefasst liegt der Betrag der Schiefe über 1 in 4 von 24 Fällen, Spanne -2.41 bis 1.33. Betrag der Schiefe der Paardifferenzen höchstens 0,76 in 11 von 12 Kampagnen, größter Betrag 1.54.

Ein Shapiro-Wilk-Test ist nicht enthalten. Die Werkzeuge haben dafür kein geprüftes Verfahren, und eine ungeprüfte eigene Umsetzung wäre kein belastbarer Beleg.

## h) Front-Nginx, beschreibend

| Variante | Laststufe | Modus | Läufe | CPU-Zeit Nginx (s) | Spitze Working Set Nginx (MiB) |
|---|---|---|---|---|---|
| node-express-sse | baseline | http | 270 | 0.028 | 10.9 |
| node-express-sse | medium | http | 270 | 0.098 | 12.0 |
| node-express-sse | stress | http | 270 | 0.902 | 24.3 |
| node-express-sse-queue | baseline | http | 180 | 0.033 | 10.9 |
| node-express-sse-queue | medium | http | 180 | 0.115 | 11.9 |
| node-express-sse-queue | stress | http | 180 | 0.913 | 24.3 |
| node-express-ws | baseline | http | 180 | 0.026 | 10.9 |
| node-express-ws | medium | http | 180 | 0.095 | 12.2 |
| node-express-ws | stress | http | 180 | 0.810 | 26.5 |
| node-minimal-sse | baseline | http | 270 | 0.028 | 10.9 |
| node-minimal-sse | medium | http | 270 | 0.098 | 12.0 |
| node-minimal-sse | stress | http | 270 | 0.895 | 24.3 |
| node-minimal-ws | baseline | http | 270 | 0.025 | 10.9 |
| node-minimal-ws | medium | http | 270 | 0.090 | 12.2 |
| node-minimal-ws | stress | http | 270 | 0.802 | 26.6 |
| php-laravel-sse | baseline | fastcgi | 270 | 0.030 | 11.0 |
| php-laravel-sse | medium | fastcgi | 270 | 0.112 | 12.3 |
| php-laravel-sse | stress | fastcgi | 270 | 1.071 | 26.7 |
| php-laravel-sse-queue | baseline | fastcgi | 180 | 0.032 | 11.0 |
| php-laravel-sse-queue | medium | fastcgi | 180 | 0.115 | 12.3 |
| php-laravel-sse-queue | stress | fastcgi | 180 | 1.088 | 26.7 |
| php-laravel-ws | baseline | http | 180 | 0.025 | 10.9 |
| php-laravel-ws | medium | http | 180 | 0.083 | 12.2 |
| php-laravel-ws | stress | http | 180 | 0.768 | 26.5 |
| php-minimal-sse | baseline | fastcgi | 270 | 0.029 | 11.0 |
| php-minimal-sse | medium | fastcgi | 270 | 0.110 | 12.1 |
| php-minimal-sse | stress | fastcgi | 270 | 1.031 | 24.4 |
| php-minimal-ws | baseline | http | 270 | 0.024 | 10.9 |
| php-minimal-ws | medium | http | 270 | 0.080 | 12.2 |
| php-minimal-ws | stress | http | 270 | 0.761 | 26.6 |

