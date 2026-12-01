# Beschreibende Auswertung von Block 2

Erzeugt am 2026-12-01T11:47:36.665Z mit `tools/orchestrate/descriptive.js` aus den Laufprotokollen. Nur beschreibend, ohne Tests. Tests und Bewertung der Hypothesen stehen in `evaluation.md`.

Werte je Variante und Laststufe über alle gültigen gewerteten Läufe von Block 2. Eine Variante, die in mehreren Vergleichen vorkommt, geht mit allen ihren Läufen ein. Perzentile nach der Methode des nächsten Rangs wie in `stats.js`.

## a) Verteilung der Lauf-Werte

### Latenz, Mittel je Lauf (ms)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 1.503 | 1.507 | 1.643 | 1.713 |
| node-express-sse | medium | 270 | 2.497 | 2.504 | 2.671 | 2.819 |
| node-express-sse | stress | 270 | 10.797 | 11.085 | 13.145 | 13.317 |
| node-express-sse-queue | baseline | 180 | 2.512 | 2.532 | 2.768 | 2.907 |
| node-express-sse-queue | medium | 180 | 3.563 | 3.569 | 3.727 | 3.884 |
| node-express-sse-queue | stress | 180 | 12.273 | 12.616 | 14.195 | 14.955 |
| node-express-ws | baseline | 180 | 1.459 | 1.460 | 1.557 | 1.580 |
| node-express-ws | medium | 180 | 2.476 | 2.486 | 2.680 | 2.765 |
| node-express-ws | stress | 180 | 10.655 | 10.955 | 12.940 | 13.158 |
| node-minimal-sse | baseline | 270 | 1.443 | 1.435 | 1.558 | 1.607 |
| node-minimal-sse | medium | 270 | 2.451 | 2.454 | 2.576 | 2.633 |
| node-minimal-sse | stress | 270 | 11.425 | 11.755 | 13.634 | 13.796 |
| node-minimal-ws | baseline | 270 | 1.444 | 1.444 | 1.540 | 1.597 |
| node-minimal-ws | medium | 270 | 2.444 | 2.441 | 2.596 | 2.706 |
| node-minimal-ws | stress | 270 | 10.218 | 10.510 | 12.531 | 12.750 |
| php-laravel-sse | baseline | 270 | 1.479 | 1.484 | 1.633 | 1.715 |
| php-laravel-sse | medium | 270 | 2.472 | 2.467 | 2.605 | 2.709 |
| php-laravel-sse | stress | 270 | 9.319 | 9.360 | 9.890 | 10.144 |
| php-laravel-sse-queue | baseline | 180 | 3.110 | 3.161 | 3.510 | 3.675 |
| php-laravel-sse-queue | medium | 180 | 3.972 | 4.001 | 4.412 | 4.523 |
| php-laravel-sse-queue | stress | 180 | 11.080 | 11.155 | 11.948 | 12.595 |
| php-laravel-ws | baseline | 180 | 3.553 | 3.536 | 3.677 | 3.722 |
| php-laravel-ws | medium | 180 | 4.733 | 4.736 | 4.890 | 4.935 |
| php-laravel-ws | stress | 180 | 13.481 | 13.495 | 14.095 | 14.732 |
| php-minimal-sse | baseline | 270 | 1.441 | 1.438 | 1.620 | 1.690 |
| php-minimal-sse | medium | 270 | 2.450 | 2.452 | 2.578 | 2.617 |
| php-minimal-sse | stress | 270 | 9.239 | 9.295 | 9.694 | 10.039 |
| php-minimal-ws | baseline | 270 | 1.497 | 1.496 | 1.628 | 1.680 |
| php-minimal-ws | medium | 270 | 2.555 | 2.557 | 2.678 | 2.758 |
| php-minimal-ws | stress | 270 | 9.299 | 9.373 | 10.023 | 10.175 |

### Verbindungsaufbau, Mittel je Lauf (ms)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 2.50 | 2.51 | 2.90 | 3.00 |
| node-express-sse | medium | 270 | 2.00 | 2.01 | 2.30 | 2.42 |
| node-express-sse | stress | 270 | 1.80 | 1.81 | 1.90 | 1.93 |
| node-express-sse-queue | baseline | 180 | 2.60 | 2.61 | 2.90 | 3.00 |
| node-express-sse-queue | medium | 180 | 2.06 | 2.08 | 2.36 | 2.48 |
| node-express-sse-queue | stress | 180 | 1.81 | 1.81 | 1.91 | 1.99 |
| node-express-ws | baseline | 180 | 2.50 | 2.46 | 2.70 | 2.80 |
| node-express-ws | medium | 180 | 1.92 | 1.95 | 2.22 | 2.36 |
| node-express-ws | stress | 180 | 1.70 | 1.71 | 1.80 | 1.88 |
| node-minimal-sse | baseline | 270 | 2.40 | 2.39 | 2.80 | 2.90 |
| node-minimal-sse | medium | 270 | 1.96 | 1.98 | 2.18 | 2.42 |
| node-minimal-sse | stress | 270 | 1.79 | 1.79 | 1.89 | 1.92 |
| node-minimal-ws | baseline | 270 | 2.40 | 2.40 | 2.70 | 2.80 |
| node-minimal-ws | medium | 270 | 1.92 | 1.94 | 2.26 | 2.38 |
| node-minimal-ws | stress | 270 | 1.70 | 1.70 | 1.80 | 1.85 |
| php-laravel-sse | baseline | 270 | 8.80 | 8.77 | 9.10 | 9.30 |
| php-laravel-sse | medium | 270 | 7.78 | 7.80 | 8.10 | 8.66 |
| php-laravel-sse | stress | 270 | 7.53 | 7.54 | 7.66 | 8.05 |
| php-laravel-sse-queue | baseline | 180 | 8.80 | 8.83 | 9.10 | 9.30 |
| php-laravel-sse-queue | medium | 180 | 7.88 | 7.88 | 8.10 | 8.30 |
| php-laravel-sse-queue | stress | 180 | 7.52 | 7.59 | 7.70 | 10.48 |
| php-laravel-ws | baseline | 180 | 2.90 | 2.88 | 3.20 | 3.20 |
| php-laravel-ws | medium | 180 | 2.36 | 2.37 | 2.56 | 2.68 |
| php-laravel-ws | stress | 180 | 2.43 | 2.43 | 2.52 | 2.57 |
| php-minimal-sse | baseline | 270 | 2.70 | 2.67 | 3.00 | 3.10 |
| php-minimal-sse | medium | 270 | 2.22 | 2.23 | 2.44 | 2.68 |
| php-minimal-sse | stress | 270 | 2.01 | 2.02 | 2.10 | 2.13 |
| php-minimal-ws | baseline | 270 | 2.50 | 2.53 | 2.80 | 3.00 |
| php-minimal-ws | medium | 270 | 2.02 | 2.05 | 2.34 | 2.44 |
| php-minimal-ws | stress | 270 | 2.10 | 2.11 | 2.19 | 2.22 |

### CPU-Zeit von Variante und Redis (s)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 0.129 | 0.131 | 0.148 | 0.161 |
| node-express-sse | medium | 270 | 0.262 | 0.266 | 0.298 | 0.315 |
| node-express-sse | stress | 270 | 1.600 | 1.643 | 1.954 | 1.995 |
| node-express-sse-queue | baseline | 180 | 0.302 | 0.309 | 0.359 | 0.395 |
| node-express-sse-queue | medium | 180 | 0.454 | 0.461 | 0.515 | 0.541 |
| node-express-sse-queue | stress | 180 | 1.843 | 1.883 | 2.134 | 2.242 |
| node-express-ws | baseline | 180 | 0.137 | 0.138 | 0.155 | 0.161 |
| node-express-ws | medium | 180 | 0.269 | 0.268 | 0.309 | 0.334 |
| node-express-ws | stress | 180 | 1.567 | 1.622 | 1.914 | 1.959 |
| node-minimal-sse | baseline | 270 | 0.125 | 0.127 | 0.139 | 0.146 |
| node-minimal-sse | medium | 270 | 0.251 | 0.257 | 0.288 | 0.316 |
| node-minimal-sse | stress | 270 | 1.644 | 1.708 | 1.984 | 2.049 |
| node-minimal-ws | baseline | 270 | 0.129 | 0.131 | 0.148 | 0.158 |
| node-minimal-ws | medium | 270 | 0.255 | 0.262 | 0.291 | 0.306 |
| node-minimal-ws | stress | 270 | 1.517 | 1.562 | 1.872 | 1.925 |
| php-laravel-sse | baseline | 270 | 0.211 | 0.212 | 0.219 | 0.235 |
| php-laravel-sse | medium | 270 | 0.657 | 0.659 | 0.671 | 0.677 |
| php-laravel-sse | stress | 270 | 5.700 | 5.702 | 5.759 | 5.781 |
| php-laravel-sse-queue | baseline | 180 | 0.402 | 0.403 | 0.411 | 0.415 |
| php-laravel-sse-queue | medium | 180 | 0.865 | 0.866 | 0.879 | 0.883 |
| php-laravel-sse-queue | stress | 180 | 5.970 | 5.979 | 6.054 | 6.079 |
| php-laravel-ws | baseline | 180 | 0.278 | 0.278 | 0.284 | 0.301 |
| php-laravel-ws | medium | 180 | 0.398 | 0.399 | 0.411 | 0.421 |
| php-laravel-ws | stress | 180 | 1.916 | 1.953 | 2.172 | 2.200 |
| php-minimal-sse | baseline | 270 | 0.152 | 0.152 | 0.156 | 0.170 |
| php-minimal-sse | medium | 270 | 0.394 | 0.395 | 0.407 | 0.416 |
| php-minimal-sse | stress | 270 | 3.132 | 3.132 | 3.173 | 3.194 |
| php-minimal-ws | baseline | 270 | 0.116 | 0.116 | 0.122 | 0.131 |
| php-minimal-ws | medium | 270 | 0.193 | 0.195 | 0.216 | 0.221 |
| php-minimal-ws | stress | 270 | 1.164 | 1.198 | 1.453 | 1.471 |

### Spitze des Working Sets von Variante und Redis (MiB)

| Variante | Laststufe | Läufe | Median | Mittelwert | p95 | p99 |
|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 51.2 | 52.0 | 57.7 | 58.5 |
| node-express-sse | medium | 270 | 54.0 | 54.5 | 58.1 | 58.3 |
| node-express-sse | stress | 270 | 63.5 | 63.9 | 66.4 | 66.8 |
| node-express-sse-queue | baseline | 180 | 89.9 | 89.9 | 93.1 | 94.1 |
| node-express-sse-queue | medium | 180 | 91.8 | 92.2 | 96.5 | 97.2 |
| node-express-sse-queue | stress | 180 | 100.0 | 100.0 | 102.6 | 103.7 |
| node-express-ws | baseline | 180 | 45.1 | 45.0 | 49.3 | 49.8 |
| node-express-ws | medium | 180 | 51.3 | 50.5 | 52.4 | 52.7 |
| node-express-ws | stress | 180 | 55.8 | 55.8 | 57.1 | 57.6 |
| node-minimal-sse | baseline | 270 | 50.0 | 50.1 | 52.1 | 52.3 |
| node-minimal-sse | medium | 270 | 52.3 | 52.5 | 56.6 | 56.9 |
| node-minimal-sse | stress | 270 | 59.3 | 61.7 | 70.9 | 72.1 |
| node-minimal-ws | baseline | 270 | 42.6 | 43.1 | 46.5 | 46.8 |
| node-minimal-ws | medium | 270 | 47.9 | 47.6 | 51.0 | 51.7 |
| node-minimal-ws | stress | 270 | 54.7 | 54.9 | 57.0 | 57.9 |
| php-laravel-sse | baseline | 270 | 1091.0 | 1099.0 | 1130.0 | 1131.9 |
| php-laravel-sse | medium | 270 | 1092.9 | 1105.7 | 1148.4 | 1149.8 |
| php-laravel-sse | stress | 270 | 1115.8 | 1110.5 | 1131.5 | 1133.6 |
| php-laravel-sse-queue | baseline | 180 | 1114.0 | 1113.7 | 1126.7 | 1128.7 |
| php-laravel-sse-queue | medium | 180 | 1122.7 | 1122.9 | 1133.0 | 1134.2 |
| php-laravel-sse-queue | stress | 180 | 1143.1 | 1143.1 | 1175.6 | 1176.9 |
| php-laravel-ws | baseline | 180 | 90.7 | 90.7 | 93.3 | 93.5 |
| php-laravel-ws | medium | 180 | 90.6 | 90.7 | 91.0 | 91.2 |
| php-laravel-ws | stress | 180 | 94.5 | 94.5 | 94.9 | 95.8 |
| php-minimal-sse | baseline | 270 | 381.0 | 381.5 | 385.9 | 386.0 |
| php-minimal-sse | medium | 270 | 388.3 | 388.6 | 394.2 | 394.4 |
| php-minimal-sse | stress | 270 | 399.2 | 396.9 | 401.6 | 401.8 |
| php-minimal-ws | baseline | 270 | 35.6 | 35.1 | 37.0 | 37.2 |
| php-minimal-ws | medium | 270 | 36.6 | 35.5 | 37.1 | 37.3 |
| php-minimal-ws | stress | 270 | 38.6 | 38.6 | 39.2 | 39.4 |

### Latenz innerhalb der Läufe (ms)

Median über die Läufe von Median, p95 und p99 der Events eines Laufs.

| Variante | Laststufe | Läufe | Median | p95 | p99 |
|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| node-express-sse | medium | 270 | 3.0 | 4.0 | 4.0 |
| node-express-sse | stress | 270 | 11.0 | 19.0 | 20.0 |
| node-express-sse-queue | baseline | 180 | 3.0 | 3.0 | 3.0 |
| node-express-sse-queue | medium | 180 | 4.0 | 5.0 | 6.0 |
| node-express-sse-queue | stress | 180 | 12.0 | 20.0 | 21.0 |
| node-express-ws | baseline | 180 | 1.0 | 2.0 | 2.0 |
| node-express-ws | medium | 180 | 2.0 | 4.0 | 4.0 |
| node-express-ws | stress | 180 | 11.0 | 19.0 | 20.0 |
| node-minimal-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| node-minimal-sse | medium | 270 | 2.0 | 4.0 | 4.0 |
| node-minimal-sse | stress | 270 | 11.0 | 20.0 | 21.0 |
| node-minimal-ws | baseline | 270 | 1.0 | 2.0 | 2.0 |
| node-minimal-ws | medium | 270 | 2.0 | 4.0 | 4.0 |
| node-minimal-ws | stress | 270 | 10.0 | 18.0 | 19.0 |
| php-laravel-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| php-laravel-sse | medium | 270 | 3.0 | 4.0 | 4.0 |
| php-laravel-sse | stress | 270 | 9.0 | 16.0 | 17.0 |
| php-laravel-sse-queue | baseline | 180 | 3.0 | 4.0 | 4.0 |
| php-laravel-sse-queue | medium | 180 | 4.0 | 5.0 | 6.0 |
| php-laravel-sse-queue | stress | 180 | 11.0 | 18.0 | 20.0 |
| php-laravel-ws | baseline | 180 | 4.0 | 4.0 | 4.0 |
| php-laravel-ws | medium | 180 | 5.0 | 6.0 | 6.0 |
| php-laravel-ws | stress | 180 | 14.0 | 16.0 | 19.0 |
| php-minimal-sse | baseline | 270 | 1.0 | 2.0 | 2.0 |
| php-minimal-sse | medium | 270 | 2.0 | 4.0 | 4.0 |
| php-minimal-sse | stress | 270 | 9.0 | 16.0 | 17.0 |
| php-minimal-ws | baseline | 270 | 1.0 | 2.0 | 2.0 |
| php-minimal-ws | medium | 270 | 3.0 | 3.0 | 4.0 |
| php-minimal-ws | stress | 270 | 10.0 | 12.0 | 16.0 |

## b) CPU-Zeit von Variante und Redis

Geschätzte Grundlast je Lauf = Grundlast der cgroup mit neuem Healthcheck (nicht gemessen) mal Dauer des Laufs. Verteilung = CPU-Zeit von Redis minus diese Grundlast. Die Zerlegung nimmt an, dass die Grundlast gleich bleibt und sich zur Arbeit für die Verteilung addiert. Die Bewertung von H8 bleibt davon unberührt.

| Variante | Laststufe | Läufe | CPU Variante (s) | CPU Redis (s) | Anteil Redis | Grundlast Redis (s) | Redis ohne Grundlast (s) | Anteil Redis ohne Grundlast |
|---|---|---|---|---|---|---|---|---|
| node-express-sse | baseline | 270 | 0.046 | 0.082 | 64.4 % | – | – | – |
| node-express-sse | medium | 270 | 0.172 | 0.086 | 33.5 % | – | – | – |
| node-express-sse | stress | 270 | 1.505 | 0.093 | 5.8 % | – | – | – |
| node-express-sse-queue | baseline | 180 | 0.155 | 0.145 | 48.3 % | – | – | – |
| node-express-sse-queue | medium | 180 | 0.301 | 0.152 | 33.4 % | – | – | – |
| node-express-sse-queue | stress | 180 | 1.688 | 0.157 | 8.5 % | – | – | – |
| node-express-ws | baseline | 180 | 0.052 | 0.084 | 61.6 % | – | – | – |
| node-express-ws | medium | 180 | 0.180 | 0.087 | 32.9 % | – | – | – |
| node-express-ws | stress | 180 | 1.474 | 0.093 | 5.9 % | – | – | – |
| node-minimal-sse | baseline | 270 | 0.043 | 0.081 | 64.8 % | – | – | – |
| node-minimal-sse | medium | 270 | 0.166 | 0.085 | 33.9 % | – | – | – |
| node-minimal-sse | stress | 270 | 1.552 | 0.092 | 5.6 % | – | – | – |
| node-minimal-ws | baseline | 270 | 0.047 | 0.082 | 63.5 % | – | – | – |
| node-minimal-ws | medium | 270 | 0.168 | 0.086 | 33.8 % | – | – | – |
| node-minimal-ws | stress | 270 | 1.426 | 0.091 | 6.0 % | – | – | – |
| php-laravel-sse | baseline | 270 | 0.115 | 0.096 | 45.7 % | – | – | – |
| php-laravel-sse | medium | 270 | 0.500 | 0.156 | 23.9 % | – | – | – |
| php-laravel-sse | stress | 270 | 4.923 | 0.770 | 13.5 % | – | – | – |
| php-laravel-sse-queue | baseline | 180 | 0.264 | 0.138 | 34.3 % | – | – | – |
| php-laravel-sse-queue | medium | 180 | 0.665 | 0.200 | 23.1 % | – | – | – |
| php-laravel-sse-queue | stress | 180 | 5.131 | 0.843 | 14.1 % | – | – | – |
| php-laravel-ws | baseline | 180 | 0.193 | 0.084 | 30.4 % | – | – | – |
| php-laravel-ws | medium | 180 | 0.310 | 0.088 | 22.2 % | – | – | – |
| php-laravel-ws | stress | 180 | 1.820 | 0.094 | 4.9 % | – | – | – |
| php-minimal-sse | baseline | 270 | 0.057 | 0.095 | 62.4 % | – | – | – |
| php-minimal-sse | medium | 270 | 0.242 | 0.152 | 38.5 % | – | – | – |
| php-minimal-sse | stress | 270 | 2.397 | 0.729 | 23.3 % | – | – | – |
| php-minimal-ws | baseline | 270 | 0.035 | 0.081 | 69.9 % | – | – | – |
| php-minimal-ws | medium | 270 | 0.106 | 0.086 | 44.4 % | – | – | – |
| php-minimal-ws | stress | 270 | 1.072 | 0.092 | 7.9 % | – | – | – |

## c) Läufe deutlich über den übrigen

Als auffällig gilt ein Lauf, dessen Latenz-Mittel mehr als 1 ms über dem Median derselben Konfiguration in derselben Kampagne liegt. Zum Vergleich steht die Zahl nach dem Kriterium „mehr als 12 % über dem Median“, mit dem DECISIONS.md 5.14 den Befund beschrieben hat. Aufgeführt sind alle Konfigurationen mit mindestens einem solchen Lauf.

| Kampagne | Variante | Position | Partner | Läufe | über +1 ms | über +12 % | Latenz übrige / auffällige (ms) | CPU Variante übrige / auffällige (s) | Laufnummern der auffälligen | Anteil in Drittel 1, 2, 3 |
|---|---|---|---|---|---|---|---|---|---|---|
| b2-c07-baseline | php-minimal-sse | A | php-laravel-sse | 90 | 0 | 2 | 1.46 / – | 0.057 / – | – | 0, 0, 0 |
| b2-c07-baseline | php-laravel-sse | B | php-minimal-sse | 90 | 0 | 3 | 1.46 / – | 0.114 / – | – | 0, 0, 0 |
| b2-c09-medium | node-express-sse | A | node-express-sse-queue | 90 | 0 | 2 | 2.57 / – | 0.172 / – | – | 0, 0, 0 |
| b2-c02-baseline | node-minimal-ws | A | php-minimal-ws | 90 | 0 | 1 | 1.46 / – | 0.051 / – | – | 0, 0, 0 |
| b2-c06-baseline | node-minimal-ws | A | node-express-ws | 90 | 0 | 1 | 1.44 / – | 0.043 / – | – | 0, 0, 0 |
| b2-c01-stress | node-minimal-sse | A | php-minimal-sse | 90 | 20 | 20 | 10.88 / 13.25 | 1.499 / 1.868 | 7, 14, 16, 17, 21, 22, 30, 32, 44, 49, 52, 53, 55, 56, 57, 59, 64, 80, 85, 95 | 8, 9, 3 |
| b2-c10-baseline | php-laravel-sse | A | php-laravel-sse-queue | 90 | 0 | 1 | 1.52 / – | 0.115 / – | – | 0, 0, 0 |
| b2-c10-baseline | php-laravel-sse-queue | B | php-laravel-sse | 90 | 0 | 9 | 3.09 / – | 0.264 / – | – | 0, 0, 0 |
| b2-c12-stress | node-minimal-sse | A | node-minimal-ws | 90 | 26 | 23 | 11.18 / 13.58 | 1.537 / 1.885 | 7, 12, 18, 19, 22, 23, 25, 34, 35, 38, 42, 48, 49, 53, 54, 55, 62, 64, 65, 68, 69, 72, 74, 76, 81, 84 | 9, 10, 7 |
| b2-c12-stress | node-minimal-ws | B | node-minimal-sse | 90 | 18 | 18 | 10.06 / 12.04 | 1.401 / 1.697 | 7, 12, 19, 28, 34, 41, 44, 51, 53, 56, 57, 58, 66, 71, 72, 84, 88, 93 | 5, 7, 6 |
| b2-c11-stress | node-express-sse-queue | A | php-laravel-sse-queue | 90 | 19 | 13 | 12.12 / 13.80 | 1.658 / 1.924 | 8, 9, 11, 23, 25, 32, 33, 34, 36, 42, 45, 51, 59, 62, 63, 83, 84, 90, 91 | 8, 7, 4 |
| b2-c11-stress | php-laravel-sse-queue | B | node-express-sse-queue | 90 | 4 | 4 | 11.06 / 12.57 | 5.106 / 5.082 | 39, 40, 75, 93 | 0, 2, 2 |
| b2-c10-stress | php-laravel-sse-queue | B | php-laravel-sse | 90 | 3 | 0 | 11.06 / 12.26 | 5.149 / 5.112 | 9, 13, 90 | 2, 0, 1 |
| b2-c09-baseline | node-express-sse | A | node-express-sse-queue | 90 | 0 | 1 | 1.54 / – | 0.049 / – | – | 0, 0, 0 |
| b2-c09-baseline | node-express-sse-queue | B | node-express-sse | 90 | 0 | 3 | 2.52 / – | 0.157 / – | – | 0, 0, 0 |
| b2-c01-baseline | node-minimal-sse | A | php-minimal-sse | 90 | 0 | 1 | 1.37 / – | 0.045 / – | – | 0, 0, 0 |
| b2-c01-baseline | php-minimal-sse | B | node-minimal-sse | 90 | 0 | 1 | 1.36 / – | 0.057 / – | – | 0, 0, 0 |
| b2-c13-baseline | php-minimal-sse | A | php-minimal-ws | 90 | 0 | 2 | 1.50 / – | 0.058 / – | – | 0, 0, 0 |
| b2-c13-baseline | php-minimal-ws | B | php-minimal-sse | 90 | 0 | 2 | 1.50 / – | 0.033 / – | – | 0, 0, 0 |
| b2-c06-medium | node-minimal-ws | A | node-express-ws | 90 | 0 | 1 | 2.45 / – | 0.169 / – | – | 0, 0, 0 |
| b2-c06-medium | node-express-ws | B | node-minimal-ws | 90 | 0 | 1 | 2.43 / – | 0.159 / – | – | 0, 0, 0 |
| b2-c02-stress | node-minimal-ws | A | php-minimal-ws | 90 | 17 | 17 | 10.30 / 12.68 | 1.450 / 1.819 | 6, 10, 18, 39, 52, 53, 61, 62, 66, 69, 76, 78, 83, 85, 87, 89, 92 | 3, 5, 9 |
| b2-c03-stress | node-express-sse | A | php-laravel-sse | 90 | 12 | 10 | 10.73 / 13.13 | 1.517 / 1.861 | 12, 19, 20, 39, 42, 49, 56, 72, 79, 80, 91, 95 | 3, 4, 5 |
| b2-c03-stress | php-laravel-sse | B | node-express-sse | 90 | 1 | 1 | 9.18 / 10.37 | 4.950 / 4.936 | 11 | 1, 0, 0 |
| b2-c09-stress | node-express-sse | A | node-express-sse-queue | 90 | 13 | 13 | 11.01 / 13.26 | 1.499 / 1.848 | 9, 11, 12, 13, 19, 25, 29, 33, 37, 54, 63, 78, 93 | 8, 3, 2 |
| b2-c09-stress | node-express-sse-queue | B | node-express-sse | 90 | 15 | 10 | 12.28 / 14.52 | 1.672 / 1.954 | 6, 12, 30, 32, 44, 45, 56, 59, 65, 66, 80, 81, 86, 91, 93 | 4, 5, 6 |
| b2-c11-baseline | node-express-sse-queue | A | php-laravel-sse-queue | 90 | 0 | 4 | 2.51 / – | 0.154 / – | – | 0, 0, 0 |
| b2-c11-baseline | php-laravel-sse-queue | B | node-express-sse-queue | 90 | 0 | 5 | 3.14 / – | 0.264 / – | – | 0, 0, 0 |
| b2-c13-stress | php-minimal-sse | A | php-minimal-ws | 90 | 2 | 1 | 9.26 / 10.40 | 2.397 / 2.365 | 52, 84 | 0, 1, 1 |
| b2-c06-stress | node-minimal-ws | A | node-express-ws | 90 | 20 | 19 | 9.80 / 11.90 | 1.347 / 1.683 | 9, 10, 12, 15, 17, 18, 28, 30, 37, 43, 50, 57, 59, 63, 65, 66, 74, 76, 94, 95 | 8, 7, 5 |
| b2-c06-stress | node-express-ws | B | node-minimal-ws | 90 | 11 | 11 | 10.39 / 12.57 | 1.448 / 1.780 | 25, 29, 36, 43, 63, 70, 73, 83, 85, 90, 94 | 2, 3, 6 |
| b2-c11-medium | php-laravel-sse-queue | B | node-express-sse-queue | 90 | 0 | 3 | 3.95 / – | 0.664 / – | – | 0, 0, 0 |
| b2-c04-stress | node-express-ws | A | php-laravel-ws | 90 | 21 | 20 | 10.71 / 12.94 | 1.486 / 1.812 | 19, 25, 26, 28, 35, 50, 51, 53, 56, 61, 62, 68, 69, 71, 72, 73, 80, 85, 89, 90, 93 | 5, 6, 10 |
| b2-c04-stress | php-laravel-ws | B | node-express-ws | 90 | 3 | 0 | 13.49 / 14.73 | 1.821 / 1.818 | 11, 70, 94 | 1, 0, 2 |
| b2-c10-medium | php-laravel-sse-queue | B | php-laravel-sse | 90 | 0 | 5 | 4.00 / – | 0.667 / – | – | 0, 0, 0 |
| b2-c05-stress | node-minimal-sse | A | node-express-sse | 90 | 22 | 20 | 11.54 / 13.50 | 1.560 / 1.852 | 11, 14, 15, 20, 25, 26, 30, 36, 44, 47, 51, 56, 57, 62, 66, 67, 70, 77, 81, 82, 88, 94 | 7, 7, 8 |
| b2-c05-stress | node-express-sse | B | node-minimal-sse | 90 | 15 | 15 | 10.48 / 12.85 | 1.457 / 1.835 | 7, 16, 19, 21, 24, 29, 35, 36, 48, 52, 63, 68, 78, 84, 92 | 7, 4, 4 |
| b2-c03-baseline | node-express-sse | A | php-laravel-sse | 90 | 0 | 2 | 1.47 / – | 0.042 / – | – | 0, 0, 0 |
| b2-c03-baseline | php-laravel-sse | B | node-express-sse | 90 | 0 | 3 | 1.47 / – | 0.115 / – | – | 0, 0, 0 |
| b2-c03-medium | php-laravel-sse | B | node-express-sse | 90 | 0 | 1 | 2.46 / – | 0.499 / – | – | 0, 0, 0 |

Weitere Werte der Laufprotokolle, Median der übrigen gegenüber Median der auffälligen Läufe, je Konfiguration mit mindestens 5 auffälligen Läufen. Sie sind Hinweise, keine Ursache.

| Kampagne | Variante | p99 (ms) | Max (ms) | Aufbau (ms) | Working Set (MiB) | CPU Redis (s) | Lastgenerator (%) | Temperatur (°C) | Bytes je s |
|---|---|---|---|---|---|---|---|---|---|
| b2-c01-stress | node-minimal-sse | 20.00 / 25.00 | 21.00 / 26.00 | 1.77 / 1.83 | 43.67 / 42.63 | 0.09 / 0.09 | 0.97 / 0.99 | 49.60 / 49.60 | 79161.99 / 79153.98 |
| b2-c12-stress | node-minimal-sse | 21.00 / 26.00 | 21.00 / 27.00 | 1.78 / 1.83 | 46.29 / 46.24 | 0.09 / 0.09 | 1.03 / 1.01 | 49.05 / 49.05 | 79162.44 / 79153.55 |
| b2-c12-stress | node-minimal-ws | 19.00 / 23.00 | 20.00 / 24.00 | 1.68 / 1.72 | 42.72 / 42.70 | 0.09 / 0.09 | 0.97 / 0.94 | 49.05 / 49.60 | 74175.53 / 74170.83 |
| b2-c11-stress | node-express-sse-queue | 21.00 / 26.00 | 22.00 / 27.00 | 1.79 / 1.83 | 85.97 / 85.44 | 0.16 / 0.16 | 1.06 / 1.09 | 49.60 / 49.05 | 92440.09 / 92813.89 |
| b2-c02-stress | node-minimal-ws | 19.00 / 24.00 | 20.00 / 25.00 | 1.72 / 1.76 | 38.91 / 38.99 | 0.09 / 0.09 | 0.94 / 0.94 | 49.60 / 49.60 | 74173.91 / 74178.07 |
| b2-c03-stress | node-express-sse | 20.00 / 25.00 | 21.00 / 26.00 | 1.80 / 1.82 | 47.44 / 47.29 | 0.09 / 0.09 | 1.08 / 1.04 | 49.60 / 49.60 | 79326.29 / 79320.52 |
| b2-c09-stress | node-express-sse | 20.00 / 25.00 | 21.00 / 26.00 | 1.79 / 1.82 | 47.70 / 47.63 | 0.10 / 0.10 | 1.03 / 1.00 | 50.15 / 49.05 | 78357.02 / 78746.70 |
| b2-c09-stress | node-express-sse-queue | 21.00 / 27.00 | 27.00 / 28.00 | 1.81 / 1.83 | 85.43 / 84.66 | 0.15 / 0.15 | 1.05 / 1.07 | 50.15 / 50.15 | 92446.29 / 92828.82 |
| b2-c06-stress | node-minimal-ws | 18.00 / 23.00 | 19.00 / 24.00 | 1.68 / 1.71 | 38.92 / 38.69 | 0.09 / 0.09 | 0.99 / 0.98 | 49.60 / 49.60 | 74178.07 / 74169.19 |
| b2-c06-stress | node-express-ws | 19.00 / 24.00 | 20.00 / 25.00 | 1.69 / 1.74 | 40.29 / 40.39 | 0.09 / 0.09 | 1.00 / 0.97 | 49.60 / 49.60 | 74177.53 / 74644.63 |
| b2-c04-stress | node-express-ws | 20.00 / 25.00 | 21.00 / 26.00 | 1.72 / 1.76 | 40.37 / 39.93 | 0.09 / 0.09 | 1.07 / 1.03 | 49.60 / 49.60 | 74176.15 / 74181.30 |
| b2-c05-stress | node-minimal-sse | 21.00 / 25.00 | 22.00 / 26.00 | 1.78 / 1.81 | 51.68 / 52.03 | 0.09 / 0.09 | 1.08 / 1.06 | 49.60 / 49.60 | 79164.14 / 79163.60 |
| b2-c05-stress | node-express-sse | 19.00 / 24.00 | 20.00 / 25.00 | 1.80 / 1.86 | 47.93 / 47.77 | 0.09 / 0.09 | 1.12 / 1.09 | 49.60 / 49.60 | 79327.66 / 79324.55 |

Den Zeitpunkt einzelner Events im Messfenster und die Zahl der Prozesse enthalten die Laufprotokolle nicht.

## d) Paare mit Differenz null und Verfahren des Wilcoxon-Tests

Paare mit einer Differenz von genau null verwirft der Wilcoxon-Test (DECISIONS.md 5.8). Bis 50 verbleibende Paare ohne Bindungen gilt der exakte Test, sonst die Normalapproximation.

| Messgröße | Nr. | Laststufe | Paare | davon Differenz null | Verfahren |
|---|---|---|---|---|---|
| latency_mean_ms | 1 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 1 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 7 | baseline | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 7 | medium | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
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
| latency_mean_ms | 13 | baseline | 90 | 2 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| latency_mean_ms | 13 | medium | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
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
| working_set_peak_bytes_total | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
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
| connect_mean_ms | 1 | baseline | 90 | 12 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 1 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 1 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | baseline | 90 | 11 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | medium | 90 | 4 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 2 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 3 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | baseline | 90 | 7 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 4 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | baseline | 90 | 9 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | medium | 90 | 8 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 5 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | baseline | 90 | 9 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | medium | 90 | 7 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 6 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 7 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | baseline | 90 | 6 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | medium | 90 | 2 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 8 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | baseline | 90 | 8 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | medium | 90 | 5 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 9 | stress | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | baseline | 90 | 12 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | medium | 90 | 3 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 10 | stress | 90 | 1 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | baseline | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 11 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | baseline | 90 | 9 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | medium | 90 | 6 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 12 | stress | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | baseline | 90 | 9 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | medium | 90 | 0 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |
| connect_mean_ms | 13 | stress | 90 | 2 | Normalapproximation (Bindungs- und Stetigkeitskorrektur) |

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
| Dauer laut Zeitplan, vom ersten Start bis zum letzten Ende | 2026-11-23T16:28:32.904Z bis 2026-11-30T09:23:28.210Z, 160.9 h |
| Zeitplandateien | 1 |
| Unterbrechungen | keine |
| höchste Temperatur des Pi | 52.90 °C |
| Drosselstatus | 0x0 |
| höchstes Mittel der Auslastung des Lastgenerators je gewertetem Lauf | 5.91 % |

Kontrollmessungen vom ersten Start bis zum letzten Ende des Zeitplans:

| Kampagne | Zeitraum | gültige Läufe | Haltezeit (s) | Clients | Median des Latenz-Mittels (ms) | Abweichung vom ersten Tag |
|---|---|---|---|---|---|---|
| 2026-11-24T08-48-29-847Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.415 | 0.0 % |
| 2026-11-25T09-31-02-232Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.282 | -5.5 % |
| 2026-11-26T10-29-34-242Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.689 | 11.3 % |
| 2026-11-27T11-04-09-829Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.688 | 11.3 % |
| 2026-11-28T11-55-01-754Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.559 | 6.0 % |
| 2026-11-29T12-58-11-435Z_control-node-minimal-sse | Zeitplan | 5 | 60 | 50 | 2.597 | 7.6 % |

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
| node-express-sse | medium | http | 270 | 0.099 | 12.0 |
| node-express-sse | stress | http | 270 | 0.895 | 24.3 |
| node-express-sse-queue | baseline | http | 180 | 0.033 | 10.9 |
| node-express-sse-queue | medium | http | 180 | 0.113 | 11.9 |
| node-express-sse-queue | stress | http | 180 | 0.915 | 24.3 |
| node-express-ws | baseline | http | 180 | 0.026 | 10.9 |
| node-express-ws | medium | http | 180 | 0.094 | 12.2 |
| node-express-ws | stress | http | 180 | 0.813 | 26.6 |
| node-minimal-sse | baseline | http | 270 | 0.028 | 10.9 |
| node-minimal-sse | medium | http | 270 | 0.099 | 12.0 |
| node-minimal-sse | stress | http | 270 | 0.902 | 24.3 |
| node-minimal-ws | baseline | http | 270 | 0.025 | 10.9 |
| node-minimal-ws | medium | http | 270 | 0.090 | 12.2 |
| node-minimal-ws | stress | http | 270 | 0.810 | 26.6 |
| php-laravel-sse | baseline | fastcgi | 270 | 0.030 | 11.0 |
| php-laravel-sse | medium | fastcgi | 270 | 0.112 | 12.3 |
| php-laravel-sse | stress | fastcgi | 270 | 1.080 | 26.6 |
| php-laravel-sse-queue | baseline | fastcgi | 180 | 0.031 | 11.0 |
| php-laravel-sse-queue | medium | fastcgi | 180 | 0.115 | 12.3 |
| php-laravel-sse-queue | stress | fastcgi | 180 | 1.100 | 26.6 |
| php-laravel-ws | baseline | http | 180 | 0.025 | 10.9 |
| php-laravel-ws | medium | http | 180 | 0.082 | 12.2 |
| php-laravel-ws | stress | http | 180 | 0.756 | 26.6 |
| php-minimal-sse | baseline | fastcgi | 270 | 0.029 | 11.0 |
| php-minimal-sse | medium | fastcgi | 270 | 0.109 | 12.1 |
| php-minimal-sse | stress | fastcgi | 270 | 1.036 | 24.4 |
| php-minimal-ws | baseline | http | 270 | 0.024 | 10.9 |
| php-minimal-ws | medium | http | 270 | 0.080 | 12.2 |
| php-minimal-ws | stress | http | 270 | 0.758 | 26.6 |

