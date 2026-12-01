# Gesamtauswertung

Erzeugt: 2026-12-01T11:23:58.464Z · Signifikanzniveau α = 0.05 · Holm-Korrektur je Familie über alle geplanten Tests · konfirmatorisch: Block 1

Vorzeichen: Differenz = A − B. Negative Werte bedeuten, dass A kleiner (bei Latenz, CPU und Speicher: besser) ist.

## latency_mean_ms (primär, Block 1, m = 39)

Mittelwert der Event-Latenz pro Lauf im Messfenster (DECISIONS.md 5.8)

| Nr. | A vs. B | Laststufe | Paare | Median-Diff in ms [95-%-KI] | Cliff's δ | r (rangbiserial) | p | p (Holm) | signifikant | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | node-minimal-sse vs. php-minimal-sse | baseline | 90 | -0.003 [-0.023, 0.026] | 0.014 (vernachlässigbar) | 0.024 | 0.843 | 1.000 | nein | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | medium | 90 | 0.044 [0.019, 0.059] | 0.353 (mittel) | 0.482 | < 0.001 | 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | stress | 90 | 1.074 [1.022, 1.146] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | baseline | 90 | -0.028 [-0.054, -0.006] | -0.266 (klein) | -0.357 | 0.003 | 0.050 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | medium | 90 | -0.108 [-0.124, -0.068] | -0.667 (groß) | -0.797 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | stress | 90 | 1.215 [1.123, 1.315] | 0.999 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | baseline | 90 | 0.021 [-0.011, 0.050] | 0.109 (vernachlässigbar) | 0.178 | 0.144 | 1.000 | nein | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | medium | 90 | 0.027 [-0.001, 0.068] | 0.285 (klein) | 0.358 | 0.003 | 0.050 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | stress | 90 | 1.352 [1.301, 1.408] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | baseline | 90 | -2.060 [-2.087, -2.036] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | medium | 90 | -2.184 [-2.224, -2.151] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | stress | 90 | -2.281 [-2.319, -2.168] | -0.895 (groß) | -0.997 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | baseline | 90 | -0.002 [-0.035, 0.012] | -0.078 (vernachlässigbar) | -0.071 | 0.564 | 1.000 | nein | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | medium | 90 | 0.002 [-0.018, 0.026] | 0.103 (vernachlässigbar) | 0.109 | 0.368 | 1.000 | nein | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | stress | 90 | -0.550 [-0.655, -0.510] | -0.739 (groß) | -0.651 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | baseline | 90 | -0.007 [-0.031, 0.008] | -0.065 (vernachlässigbar) | -0.129 | 0.290 | 1.000 | nein | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | medium | 90 | 0.004 [-0.013, 0.022] | -0.056 (vernachlässigbar) | -0.051 | 0.674 | 1.000 | nein | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | stress | 90 | -0.032 [-0.081, -0.006] | -0.220 (klein) | -0.215 | 0.077 | 0.843 | nein | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | baseline | 90 | 0.009 [-0.018, 0.044] | 0.088 (vernachlässigbar) | 0.124 | 0.310 | 1.000 | nein | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | medium | 90 | 0.025 [-0.005, 0.053] | 0.143 (vernachlässigbar) | 0.237 | 0.051 | 0.666 | nein | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | stress | 90 | 0.090 [0.069, 0.132] | 0.448 (mittel) | 0.541 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | baseline | 90 | -2.035 [-2.059, -1.978] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | medium | 90 | -2.151 [-2.211, -2.111] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | stress | 90 | -3.786 [-3.928, -3.706] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | baseline | 90 | -0.897 [-0.929, -0.846] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | medium | 90 | -1.094 [-1.122, -1.079] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | stress | 90 | -0.259 [-0.449, -0.181] | -0.650 (groß) | -0.654 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | baseline | 90 | -1.607 [-1.652, -1.564] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | medium | 90 | -1.475 [-1.530, -1.405] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | stress | 90 | -1.386 [-1.443, -1.324] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | baseline | 90 | -0.643 [-0.712, -0.614] | -0.996 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | medium | 90 | -0.411 [-0.463, -0.323] | -0.909 (groß) | -0.988 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | stress | 90 | 1.118 [1.048, 1.347] | 0.999 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | baseline | 90 | 0.012 [-0.014, 0.035] | 0.167 (klein) | 0.174 | 0.154 | 1.000 | nein | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | medium | 90 | 0.026 [-0.011, 0.066] | 0.194 (klein) | 0.225 | 0.064 | 0.763 | nein | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | stress | 90 | 0.342 [0.256, 0.398] | 0.405 (mittel) | 0.164 | 0.176 | 1.000 | nein | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | baseline | 90 | 0.002 [-0.020, 0.034] | 0.015 (vernachlässigbar) | 0.038 | 0.757 | 1.000 | nein | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | medium | 90 | -0.073 [-0.114, -0.056] | -0.585 (groß) | -0.726 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | stress | 90 | 0.266 [0.231, 0.322] | 0.717 (groß) | 0.778 | < 0.001 | < 0.001 | ja | gemessen |

## cpu_seconds_total (sekundär, Block 1, m = 39)

CPU-Zeit von Zelle und Redis pro Lauf (DECISIONS.md 5.16)

| Nr. | A vs. B | Laststufe | Paare | Median-Diff in s [95-%-KI] | Cliff's δ | r (rangbiserial) | p | p (Holm) | signifikant | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | node-minimal-sse vs. php-minimal-sse | baseline | 90 | -0.027 [-0.029, -0.025] | -0.969 (groß) | -0.997 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | medium | 90 | -0.155 [-0.157, -0.152] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | stress | 90 | -1.585 [-1.596, -1.568] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | baseline | 90 | 0.016 [0.015, 0.018] | 0.974 (groß) | 0.999 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | medium | 90 | 0.068 [0.067, 0.072] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | stress | 90 | 0.431 [0.404, 0.442] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | baseline | 90 | -0.084 [-0.086, -0.082] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | medium | 90 | -0.403 [-0.406, -0.399] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | stress | 90 | -4.003 [-4.017, -3.992] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | baseline | 90 | -0.140 [-0.141, -0.138] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | medium | 90 | -0.115 [-0.118, -0.112] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | stress | 90 | -0.301 [-0.317, -0.279] | -0.833 (groß) | -0.982 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | baseline | 90 | -0.006 [-0.007, -0.005] | -0.658 (groß) | -0.776 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | medium | 90 | 0.004 [0.001, 0.007] | 0.245 (klein) | 0.218 | 0.073 | 0.291 | nein | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | stress | 90 | -0.062 [-0.082, -0.052] | -0.629 (groß) | -0.591 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | baseline | 90 | 0.002 [0.001, 0.004] | 0.282 (klein) | 0.472 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | medium | 90 | 0.001 [-0.001, 0.004] | 0.012 (vernachlässigbar) | 0.107 | 0.380 | 1.000 | nein | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | stress | 90 | -0.006 [-0.021, 0.007] | -0.034 (vernachlässigbar) | -0.098 | 0.421 | 1.000 | nein | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | baseline | 90 | -0.058 [-0.059, -0.057] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | medium | 90 | -0.258 [-0.259, -0.255] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | stress | 90 | -2.481 [-2.487, -2.472] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | baseline | 90 | -0.155 [-0.156, -0.154] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | medium | 90 | -0.190 [-0.193, -0.189] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | stress | 90 | -0.760 [-0.767, -0.750] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | baseline | 90 | -0.149 [-0.152, -0.148] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | medium | 90 | -0.198 [-0.201, -0.191] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | stress | 90 | -0.108 [-0.129, -0.081] | -0.737 (groß) | -0.796 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | baseline | 90 | -0.184 [-0.186, -0.183] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | medium | 90 | -0.201 [-0.203, -0.199] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | stress | 90 | -0.287 [-0.298, -0.277] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | baseline | 90 | -0.114 [-0.115, -0.112] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | medium | 90 | -0.397 [-0.401, -0.390] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | stress | 90 | -4.091 [-4.100, -4.057] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | baseline | 90 | 0.002 [0.000, 0.004] | 0.202 (klein) | 0.332 | 0.006 | 0.031 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | medium | 90 | 0.014 [0.010, 0.018] | 0.697 (groß) | 0.713 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | stress | 90 | 0.023 [0.005, 0.042] | 0.144 (vernachlässigbar) | 0.069 | 0.570 | 1.000 | nein | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | baseline | 90 | 0.042 [0.042, 0.043] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | medium | 90 | 0.214 [0.212, 0.215] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | stress | 90 | 1.988 [1.982, 1.998] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |

## working_set_peak_bytes_total (sekundär, Block 1, m = 39)

Spitze des Speicher-Working-Sets von Zelle und Redis pro Lauf (DECISIONS.md 5.16)

| Nr. | A vs. B | Laststufe | Paare | Median-Diff in MiB [95-%-KI] | Cliff's δ | r (rangbiserial) | p | p (Holm) | signifikant | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | node-minimal-sse vs. php-minimal-sse | baseline | 90 | -337.4 [-337.7, -337.0] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | medium | 90 | -348.9 [-349.0, -348.7] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | stress | 90 | -335.5 [-336.1, -335.3] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | baseline | 90 | 8.4 [8.0, 8.7] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | medium | 90 | 13.6 [13.4, 13.8] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | stress | 90 | 15.6 [15.5, 15.8] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | baseline | 90 | -1037.6 [-1038.5, -1037.1] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | medium | 90 | -1035.5 [-1037.1, -1034.3] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | stress | 90 | -1027.9 [-1030.2, -1025.6] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | baseline | 90 | -45.1 [-45.3, -44.7] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | medium | 90 | -40.9 [-41.2, -40.7] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | stress | 90 | -40.0 [-40.2, -39.8] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | baseline | 90 | 8.3 [7.7, 9.1] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | medium | 90 | -0.6 [-0.8, -0.4] | -0.326 (klein) | -0.790 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | stress | 90 | -3.9 [-4.3, -3.2] | -0.919 (groß) | -0.986 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | baseline | 90 | -1.2 [-1.3, -1.2] | -0.543 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | medium | 90 | -0.9 [-0.9, -0.7] | -0.421 (mittel) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | stress | 90 | -1.6 [-1.8, -1.3] | -0.820 (groß) | -0.948 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | baseline | 90 | -713.7 [-715.8, -711.4] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | medium | 90 | -712.2 [-713.6, -711.0] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | stress | 90 | -752.1 [-753.9, -749.7] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | baseline | 90 | -55.8 [-55.9, -55.8] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | medium | 90 | -54.1 [-54.2, -54.0] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | stress | 90 | -59.3 [-59.3, -59.2] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | baseline | 90 | -43.1 [-43.8, -42.3] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | medium | 90 | -40.9 [-41.2, -40.5] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | stress | 90 | -38.9 [-39.5, -38.2] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | baseline | 90 | -33.2 [-33.4, -33.1] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | medium | 90 | -2.7 [-2.9, -2.6] | -0.208 (klein) | -0.997 | < 0.001 | < 0.001 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | stress | 90 | -28.3 [-28.6, -28.0] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | baseline | 90 | -1020.3 [-1020.8, -1012.3] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | medium | 90 | -1035.0 [-1038.5, -1034.5] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | stress | 90 | -1036.3 [-1038.5, -1033.9] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | baseline | 90 | 3.0 [2.8, 3.1] | 0.897 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | medium | 90 | 2.1 [1.9, 2.3] | 0.666 (groß) | 0.808 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | stress | 90 | 7.1 [6.8, 8.0] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | baseline | 90 | 350.8 [349.7, 351.0] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | medium | 90 | 350.3 [349.3, 351.3] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | stress | 90 | 362.7 [362.6, 362.8] | 1.000 (groß) | 1.000 | < 0.001 | < 0.001 | ja | gemessen |

## connect_mean_ms (sekundär, Block 1, m = 39)

Mittlere Dauer des Verbindungsaufbaus pro Lauf (DECISIONS.md 5.8, 5.9)

| Nr. | A vs. B | Laststufe | Paare | Median-Diff in ms [95-%-KI] | Cliff's δ | r (rangbiserial) | p | p (Holm) | signifikant | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | node-minimal-sse vs. php-minimal-sse | baseline | 90 | -0.200 [-0.300, -0.100] | -0.509 (groß) | -0.709 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | medium | 90 | -0.260 [-0.300, -0.210] | -0.806 (groß) | -0.931 | < 0.001 | < 0.001 | ja | gemessen |
| 1 | node-minimal-sse vs. php-minimal-sse | stress | 90 | -0.258 [-0.282, -0.242] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | baseline | 90 | -0.100 [-0.200, 0.000] | -0.253 (klein) | -0.338 | 0.007 | 0.076 | nein | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | medium | 90 | -0.120 [-0.160, -0.080] | -0.481 (groß) | -0.599 | < 0.001 | < 0.001 | ja | gemessen |
| 2 | node-minimal-ws vs. php-minimal-ws | stress | 90 | -0.378 [-0.391, -0.366] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | baseline | 90 | -6.100 [-6.200, -6.100] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | medium | 90 | -5.780 [-5.820, -5.740] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 3 | node-express-sse vs. php-laravel-sse | stress | 90 | -5.572 [-5.586, -5.555] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | baseline | 90 | -0.350 [-0.400, -0.300] | -0.829 (groß) | -0.974 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | medium | 90 | -0.360 [-0.440, -0.340] | -0.948 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 4 | node-express-ws vs. php-laravel-ws | stress | 90 | -0.734 [-0.754, -0.703] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | baseline | 90 | -0.100 [-0.200, 0.000] | -0.326 (klein) | -0.444 | < 0.001 | 0.010 | ja | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | medium | 90 | -0.020 [-0.050, 0.020] | -0.168 (klein) | -0.159 | 0.200 | 0.998 | nein | gemessen |
| 5 | node-minimal-sse vs. node-express-sse | stress | 90 | -0.032 [-0.053, 0.004] | -0.272 (klein) | -0.365 | 0.003 | 0.032 | ja | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | baseline | 90 | 0.100 [0.000, 0.200] | 0.157 (klein) | 0.235 | 0.063 | 0.444 | nein | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | medium | 90 | 0.040 [-0.010, 0.060] | 0.112 (vernachlässigbar) | 0.189 | 0.126 | 0.755 | nein | gemessen |
| 6 | node-minimal-ws vs. node-express-ws | stress | 90 | 0.012 [-0.006, 0.020] | 0.032 (vernachlässigbar) | 0.058 | 0.633 | 1.000 | nein | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | baseline | 90 | -6.000 [-6.100, -6.000] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | medium | 90 | -5.460 [-5.480, -5.420] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 7 | php-minimal-sse vs. php-laravel-sse | stress | 90 | -5.356 [-5.369, -5.340] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | baseline | 90 | -0.250 [-0.400, -0.200] | -0.664 (groß) | -0.848 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | medium | 90 | -0.300 [-0.330, -0.280] | -0.847 (groß) | -0.953 | < 0.001 | < 0.001 | ja | gemessen |
| 8 | php-minimal-ws vs. php-laravel-ws | stress | 90 | -0.333 [-0.347, -0.317] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | baseline | 90 | -0.100 [-0.100, 0.050] | -0.110 (vernachlässigbar) | -0.110 | 0.382 | 1.000 | nein | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | medium | 90 | -0.040 [-0.060, 0.000] | -0.112 (vernachlässigbar) | -0.090 | 0.474 | 1.000 | nein | gemessen |
| 9 | node-express-sse vs. node-express-sse-queue | stress | 90 | -0.009 [-0.028, 0.006] | -0.032 (vernachlässigbar) | -0.075 | 0.546 | 1.000 | nein | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | baseline | 90 | -0.100 [-0.100, 0.000] | -0.230 (klein) | -0.314 | 0.016 | 0.147 | nein | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | medium | 90 | -0.070 [-0.120, -0.020] | -0.277 (klein) | -0.396 | 0.001 | 0.018 | ja | gemessen |
| 10 | php-laravel-sse vs. php-laravel-sse-queue | stress | 90 | -0.032 [-0.055, -0.017] | -0.374 (mittel) | -0.466 | < 0.001 | 0.002 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | baseline | 90 | -6.200 [-6.200, -6.200] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | medium | 90 | -5.720 [-5.750, -5.680] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 11 | node-express-sse-queue vs. php-laravel-sse-queue | stress | 90 | -5.610 [-5.628, -5.582] | -1.000 (groß) | -1.000 | < 0.001 | < 0.001 | ja | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | baseline | 90 | 0.100 [0.000, 0.100] | 0.194 (klein) | 0.279 | 0.031 | 0.246 | nein | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | medium | 90 | 0.060 [0.020, 0.100] | 0.219 (klein) | 0.301 | 0.015 | 0.147 | nein | gemessen |
| 12 | node-minimal-sse vs. node-minimal-ws | stress | 90 | 0.079 [0.057, 0.090] | 0.581 (groß) | 0.870 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | baseline | 90 | 0.200 [0.100, 0.250] | 0.530 (groß) | 0.736 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | medium | 90 | 0.180 [0.160, 0.220] | 0.795 (groß) | 0.883 | < 0.001 | < 0.001 | ja | gemessen |
| 13 | php-minimal-sse vs. php-minimal-ws | stress | 90 | -0.089 [-0.099, -0.066] | -0.767 (groß) | -0.912 | < 0.001 | < 0.001 | ja | gemessen |

## Replikation (Block 2 gegen Block 1)

Beschreibender Abgleich ohne eigene Signifikanzaussage. Ein Ergebnis gilt als repliziert, wenn Block 2 dieselbe Richtung der Median-Differenz zeigt und sich die 95-%-Konfidenzintervalle beider Blöcke überlappen. Die Effektklasse wird berichtet, ist aber keine Bedingung.

Eine Median-Differenz von genau 0 gilt als eigene Richtung. Die letzten beiden Spalten sind nur beschreibend und ändern die Regel nicht (DECISIONS.md 5.8).

| Messgröße | verglichen | repliziert | gleiche Richtung | KI überlappen | gleiche Effektklasse | KI Block 1 enthält 0 | Block 2 allein signifikant, gleiche Richtung (ohne Holm) |
|---|---|---|---|---|---|---|---|
| latency_mean_ms | 39 | 21 | 30 | 27 | 30 | 12 | 26 |
| cpu_seconds_total | 39 | 17 | 34 | 17 | 32 | 2 | 34 |
| working_set_peak_bytes_total | 39 | 7 | 37 | 7 | 35 | 0 | 37 |
| connect_mean_ms | 39 | 27 | 33 | 31 | 32 | 12 | 31 |

### Replikation je Test, latency_mean_ms

| Nr. | Laststufe | repliziert | gleiche Richtung | KI überlappen | gleiche Effektklasse | KI Block 1 enthält 0 | Block 2 allein signifikant, gleiche Richtung |
|---|---|---|---|---|---|---|---|
| 1 | baseline | nein | nein | ja | ja | ja | nein |
| 1 | medium | ja | ja | ja | ja | nein | ja |
| 1 | stress | nein | ja | nein | ja | nein | ja |
| 2 | baseline | nein | nein | ja | nein | nein | nein |
| 2 | medium | ja | ja | ja | ja | nein | ja |
| 2 | stress | ja | ja | ja | ja | nein | ja |
| 3 | baseline | ja | ja | ja | ja | ja | nein |
| 3 | medium | ja | ja | ja | nein | ja | nein |
| 3 | stress | nein | ja | nein | ja | nein | ja |
| 4 | baseline | ja | ja | ja | ja | nein | ja |
| 4 | medium | ja | ja | ja | ja | nein | ja |
| 4 | stress | nein | ja | nein | ja | nein | ja |
| 5 | baseline | nein | nein | ja | ja | ja | nein |
| 5 | medium | nein | nein | ja | ja | ja | nein |
| 5 | stress | nein | nein | nein | ja | nein | nein |
| 6 | baseline | ja | ja | ja | ja | ja | nein |
| 6 | medium | ja | ja | ja | ja | ja | nein |
| 6 | stress | nein | ja | nein | nein | nein | ja |
| 7 | baseline | nein | nein | ja | ja | ja | nein |
| 7 | medium | ja | ja | ja | nein | ja | ja |
| 7 | stress | nein | nein | nein | nein | nein | nein |
| 8 | baseline | ja | ja | ja | ja | nein | ja |
| 8 | medium | ja | ja | ja | ja | nein | ja |
| 8 | stress | ja | ja | ja | ja | nein | ja |
| 9 | baseline | nein | ja | nein | ja | nein | ja |
| 9 | medium | nein | ja | nein | ja | nein | ja |
| 9 | stress | nein | ja | nein | ja | nein | ja |
| 10 | baseline | ja | ja | ja | ja | nein | ja |
| 10 | medium | ja | ja | ja | ja | nein | ja |
| 10 | stress | nein | ja | nein | ja | nein | ja |
| 11 | baseline | ja | ja | ja | ja | nein | ja |
| 11 | medium | ja | ja | ja | ja | nein | ja |
| 11 | stress | ja | ja | ja | ja | nein | ja |
| 12 | baseline | ja | ja | ja | ja | ja | ja |
| 12 | medium | ja | ja | ja | nein | ja | ja |
| 12 | stress | nein | ja | nein | nein | nein | ja |
| 13 | baseline | nein | nein | ja | ja | ja | nein |
| 13 | medium | ja | ja | ja | nein | nein | ja |
| 13 | stress | nein | nein | nein | nein | nein | nein |

### Replikation je Test, cpu_seconds_total

| Nr. | Laststufe | repliziert | gleiche Richtung | KI überlappen | gleiche Effektklasse | KI Block 1 enthält 0 | Block 2 allein signifikant, gleiche Richtung |
|---|---|---|---|---|---|---|---|
| 1 | baseline | ja | ja | ja | ja | nein | ja |
| 1 | medium | nein | ja | nein | ja | nein | ja |
| 1 | stress | nein | ja | nein | ja | nein | ja |
| 2 | baseline | ja | ja | ja | ja | nein | ja |
| 2 | medium | ja | ja | ja | ja | nein | ja |
| 2 | stress | nein | ja | nein | ja | nein | ja |
| 3 | baseline | nein | ja | nein | ja | nein | ja |
| 3 | medium | ja | ja | ja | ja | nein | ja |
| 3 | stress | nein | ja | nein | ja | nein | ja |
| 4 | baseline | ja | ja | ja | ja | nein | ja |
| 4 | medium | ja | ja | ja | ja | nein | ja |
| 4 | stress | ja | ja | ja | ja | nein | ja |
| 5 | baseline | ja | ja | ja | ja | nein | ja |
| 5 | medium | nein | nein | nein | nein | nein | nein |
| 5 | stress | nein | nein | nein | ja | nein | nein |
| 6 | baseline | nein | nein | nein | nein | nein | nein |
| 6 | medium | nein | ja | nein | nein | ja | ja |
| 6 | stress | nein | ja | nein | nein | ja | ja |
| 7 | baseline | ja | ja | ja | ja | nein | ja |
| 7 | medium | nein | ja | nein | ja | nein | ja |
| 7 | stress | nein | ja | nein | ja | nein | ja |
| 8 | baseline | ja | ja | ja | ja | nein | ja |
| 8 | medium | nein | ja | nein | ja | nein | ja |
| 8 | stress | nein | ja | nein | ja | nein | ja |
| 9 | baseline | nein | ja | nein | ja | nein | ja |
| 9 | medium | ja | ja | ja | ja | nein | ja |
| 9 | stress | nein | ja | nein | ja | nein | ja |
| 10 | baseline | ja | ja | ja | ja | nein | ja |
| 10 | medium | ja | ja | ja | ja | nein | ja |
| 10 | stress | ja | ja | ja | ja | nein | ja |
| 11 | baseline | nein | ja | nein | ja | nein | ja |
| 11 | medium | nein | ja | nein | ja | nein | ja |
| 11 | stress | ja | ja | ja | ja | nein | ja |
| 12 | baseline | nein | nein | nein | nein | nein | nein |
| 12 | medium | nein | nein | nein | nein | nein | nein |
| 12 | stress | nein | ja | nein | nein | nein | ja |
| 13 | baseline | ja | ja | ja | ja | nein | ja |
| 13 | medium | ja | ja | ja | ja | nein | ja |
| 13 | stress | nein | ja | nein | ja | nein | ja |

### Replikation je Test, working_set_peak_bytes_total

| Nr. | Laststufe | repliziert | gleiche Richtung | KI überlappen | gleiche Effektklasse | KI Block 1 enthält 0 | Block 2 allein signifikant, gleiche Richtung |
|---|---|---|---|---|---|---|---|
| 1 | baseline | nein | ja | nein | ja | nein | ja |
| 1 | medium | nein | ja | nein | ja | nein | ja |
| 1 | stress | nein | ja | nein | ja | nein | ja |
| 2 | baseline | ja | ja | ja | ja | nein | ja |
| 2 | medium | ja | ja | ja | ja | nein | ja |
| 2 | stress | ja | ja | ja | ja | nein | ja |
| 3 | baseline | nein | ja | nein | ja | nein | ja |
| 3 | medium | nein | ja | nein | ja | nein | ja |
| 3 | stress | ja | ja | ja | ja | nein | ja |
| 4 | baseline | ja | ja | ja | ja | nein | ja |
| 4 | medium | nein | ja | nein | ja | nein | ja |
| 4 | stress | nein | ja | nein | ja | nein | ja |
| 5 | baseline | nein | ja | nein | ja | nein | ja |
| 5 | medium | nein | ja | nein | nein | nein | ja |
| 5 | stress | nein | nein | nein | ja | nein | nein |
| 6 | baseline | nein | nein | nein | ja | nein | nein |
| 6 | medium | nein | ja | nein | nein | nein | ja |
| 6 | stress | ja | ja | ja | ja | nein | ja |
| 7 | baseline | nein | ja | nein | ja | nein | ja |
| 7 | medium | nein | ja | nein | ja | nein | ja |
| 7 | stress | nein | ja | nein | ja | nein | ja |
| 8 | baseline | nein | ja | nein | ja | nein | ja |
| 8 | medium | nein | ja | nein | ja | nein | ja |
| 8 | stress | nein | ja | nein | ja | nein | ja |
| 9 | baseline | nein | ja | nein | ja | nein | ja |
| 9 | medium | nein | ja | nein | ja | nein | ja |
| 9 | stress | nein | ja | nein | ja | nein | ja |
| 10 | baseline | nein | ja | nein | ja | nein | ja |
| 10 | medium | nein | ja | nein | nein | nein | ja |
| 10 | stress | nein | ja | nein | nein | nein | ja |
| 11 | baseline | nein | ja | nein | ja | nein | ja |
| 11 | medium | nein | ja | nein | ja | nein | ja |
| 11 | stress | nein | ja | nein | ja | nein | ja |
| 12 | baseline | nein | ja | nein | ja | nein | ja |
| 12 | medium | nein | ja | nein | ja | nein | ja |
| 12 | stress | nein | ja | nein | ja | nein | ja |
| 13 | baseline | nein | ja | nein | ja | nein | ja |
| 13 | medium | ja | ja | ja | ja | nein | ja |
| 13 | stress | nein | ja | nein | ja | nein | ja |

### Replikation je Test, connect_mean_ms

| Nr. | Laststufe | repliziert | gleiche Richtung | KI überlappen | gleiche Effektklasse | KI Block 1 enthält 0 | Block 2 allein signifikant, gleiche Richtung |
|---|---|---|---|---|---|---|---|
| 1 | baseline | ja | ja | ja | nein | nein | ja |
| 1 | medium | ja | ja | ja | ja | nein | ja |
| 1 | stress | ja | ja | ja | ja | nein | ja |
| 2 | baseline | ja | ja | ja | ja | ja | ja |
| 2 | medium | ja | ja | ja | ja | nein | ja |
| 2 | stress | ja | ja | ja | ja | nein | ja |
| 3 | baseline | nein | ja | nein | ja | nein | ja |
| 3 | medium | ja | ja | ja | ja | nein | ja |
| 3 | stress | nein | ja | nein | ja | nein | ja |
| 4 | baseline | ja | ja | ja | ja | nein | ja |
| 4 | medium | ja | ja | ja | ja | nein | ja |
| 4 | stress | ja | ja | ja | ja | nein | ja |
| 5 | baseline | ja | ja | ja | nein | ja | ja |
| 5 | medium | ja | ja | ja | ja | ja | ja |
| 5 | stress | ja | ja | ja | ja | ja | ja |
| 6 | baseline | nein | nein | ja | ja | ja | nein |
| 6 | medium | nein | nein | ja | ja | ja | nein |
| 6 | stress | nein | nein | ja | ja | ja | nein |
| 7 | baseline | ja | ja | ja | ja | nein | ja |
| 7 | medium | nein | ja | nein | ja | nein | ja |
| 7 | stress | nein | ja | nein | ja | nein | ja |
| 8 | baseline | ja | ja | ja | ja | nein | ja |
| 8 | medium | ja | ja | ja | ja | nein | ja |
| 8 | stress | ja | ja | ja | ja | nein | ja |
| 9 | baseline | ja | ja | ja | ja | ja | nein |
| 9 | medium | ja | ja | ja | nein | ja | ja |
| 9 | stress | ja | ja | ja | ja | ja | nein |
| 10 | baseline | nein | nein | ja | nein | ja | nein |
| 10 | medium | ja | ja | ja | ja | nein | ja |
| 10 | stress | nein | nein | nein | nein | nein | nein |
| 11 | baseline | ja | ja | ja | ja | nein | ja |
| 11 | medium | nein | ja | nein | ja | nein | ja |
| 11 | stress | nein | ja | nein | ja | nein | ja |
| 12 | baseline | nein | nein | nein | ja | ja | nein |
| 12 | medium | ja | ja | ja | nein | nein | ja |
| 12 | stress | ja | ja | ja | ja | nein | ja |
| 13 | baseline | ja | ja | ja | nein | nein | ja |
| 13 | medium | ja | ja | ja | ja | nein | ja |
| 13 | stress | ja | ja | ja | ja | nein | ja |

## Sensitivitätsanalyse (Symmetrie, Hodges-Lehmann, Vorzeichentest)

Der Wilcoxon-Vorzeichen-Rang-Test bleibt der vorab festgelegte Test und entscheidet über alle Ergebnisse. Er setzt annähernd symmetrische Paardifferenzen voraus. Nur dann ist ein signifikantes Ergebnis eine Aussage über den Median der Differenzen, sonst über den Hodges-Lehmann-Pseudomedian (Median aller Walsh-Mittel). Diese Analyse ist beschreibend (DECISIONS.md 5.8). Sie zeigt je Test die Schiefe der Differenzen (Bowley aus Quartilen mit linearer Interpolation, Momenten-Schiefe aus Populationsmomenten), den Hodges-Lehmann-Schätzer über alle Differenzen und den exakten zweiseitigen Vorzeichentest, der keine Symmetrie braucht und den Median direkt prüft. Differenzen von genau 0 entfallen in beiden Tests. Beide Tests sind je Familie über dieselben 39 Tests nach Holm korrigiert. Für den Wiederholungsblock ist die Wilcoxon-Spalte nur beschreibend und ändert die Replikationsregel nicht.

### Block 1, Übersicht

| Messgröße | Tests | beide signifikant | nur Wilcoxon | nur Vorzeichentest | keiner | Bowley-Schiefe < 0,1 / < 0,3 / < 0,5 / ab 0,5 | Momenten-Schiefe < 0,5 / < 1 / < 2 / ab 2 | Abstand Median zu Hodges-Lehmann in IQR < 0,05 / < 0,1 / < 0,25 / ab 0,25 | stark schief (Bowley ab 0,5), davon alle Differenzen gleich gerichtet |
|---|---|---|---|---|---|---|---|---|---|
| latency_mean_ms | 39 | 24 | 2 | 1 | 12 | 17 / 17 / 0 / 5 | 22 / 10 / 7 / 0 | 24 / 8 / 7 / 0 | 5, 2 |
| cpu_seconds_total | 39 | 34 | 1 | 0 | 4 | 12 / 17 / 6 / 4 | 19 / 12 / 7 / 1 | 18 / 13 / 8 / 0 | 4, 1 |
| working_set_peak_bytes_total | 39 | 39 | 0 | 0 | 0 | 16 / 18 / 1 / 4 | 28 / 5 / 5 / 1 | 22 / 9 / 6 / 2 | 4, 4 |
| connect_mean_ms | 39 | 27 | 1 | 0 | 11 | 19 / 15 / 5 / 0 | 34 / 3 / 0 / 2 | 23 / 10 / 6 / 0 | 0, 0 |

Unterschiedliche Testentscheide: 5. Gegensätzliche Richtungen (Median gegen Hodges-Lehmann oder Wilcoxon gegen Vorzeichentest): 2. Signifikante Tests, deren Median gegen die Richtung des Wilcoxon-Tests zeigt: 0.

### Block 1, je Test, latency_mean_ms

| Nr. | Laststufe | Median-Diff (ms) | Hodges-Lehmann (ms) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.003 | 0.002 | 0.16 | -0.13 | +43/−46/0:1 | 1.000 | nein | 1.000 | nein | 0.01 |
| 1 | medium | 0.044 | 0.042 | 0.06 | 0.04 | +62/−28 | 0.007 | ja | 0.001 | ja | 0.35 |
| 1 | stress | 1.074 | 1.139 | 0.54 | 1.30 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | baseline | -0.028 | -0.033 | -0.06 | -0.25 | +33/−57 | 0.208 | nein **(abweichend)** | 0.050 | ja | -0.27 |
| 2 | medium | -0.108 | -0.100 | 0.09 | -1.49 | +19/−71 | < 0.001 | ja | < 0.001 | ja | -0.67 |
| 2 | stress | 1.215 | 1.238 | -0.14 | 1.36 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | 0.021 | 0.019 | 0.03 | -0.38 | +53/−37 | 1.000 | nein | 1.000 | nein | 0.11 |
| 3 | medium | 0.027 | 0.036 | 0.24 | 0.69 | +52/−37/0:1 | 1.000 | nein **(abweichend)** | 0.050 | ja | 0.28 |
| 3 | stress | 1.352 | 1.394 | 0.15 | 1.39 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 4 | baseline | -2.060 | -2.054 | 0.07 | 0.60 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -2.184 | -2.182 | 0.05 | 1.23 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -2.281 | -2.198 | 0.26 | 1.50 | +2/−88 | < 0.001 | ja | < 0.001 | ja | -0.90 |
| 5 | baseline | -0.002 | -0.006 | -0.17 | 0.53 | +43/−46/0:1 | 1.000 | nein | 1.000 | nein | -0.08 |
| 5 | medium | 0.002 | 0.009 | 0.28 | -0.08 | +46/−44 | 1.000 | nein | 1.000 | nein | 0.10 |
| 5 | stress | -0.550 | -0.603 | -0.64 | 0.10 | +13/−77 | < 0.001 | ja | < 0.001 | ja | -0.74 |
| 6 | baseline | -0.007 | -0.013 | -0.15 | 0.15 | +39/−51 | 1.000 | nein | 1.000 | nein | -0.07 |
| 6 | medium | 0.004 | -0.005 | -0.26 | 0.07 | +46/−44 | 1.000 | nein | 1.000 | nein | -0.06 |
| 6 | stress | -0.032 | -0.045 | -0.15 | 0.04 | +34/−56 | 0.342 | nein | 0.843 | nein | -0.22 |
| 7 | baseline | 0.009 | 0.013 | 0.00 | -0.18 | +49/−41 | 1.000 | nein | 1.000 | nein | 0.09 |
| 7 | medium | 0.025 | 0.020 | -0.14 | -0.37 | +53/−37 | 1.000 | nein | 0.666 | nein | 0.14 |
| 7 | stress | 0.090 | 0.093 | 0.07 | -0.75 | +67/−23 | < 0.001 | ja | < 0.001 | ja | 0.45 |
| 8 | baseline | -2.035 | -2.017 | 0.23 | 0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -2.151 | -2.162 | -0.06 | -0.54 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -3.786 | -3.724 | 0.27 | 0.50 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.897 | -0.890 | 0.01 | 0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -1.094 | -1.101 | -0.19 | -0.49 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -0.259 | -0.479 | -0.71 | -0.07 | +20/−70 | < 0.001 | ja | < 0.001 | ja | -0.65 |
| 10 | baseline | -1.607 | -1.619 | 0.03 | -0.75 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | medium | -1.475 | -1.483 | -0.11 | 0.58 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | stress | -1.386 | -1.394 | -0.01 | -0.60 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | baseline | -0.643 | -0.671 | -0.16 | -0.50 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -0.411 | -0.389 | 0.14 | 0.24 | +3/−87 | < 0.001 | ja | < 0.001 | ja | -0.91 |
| 11 | stress | 1.118 | 1.317 | 0.53 | 1.26 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 12 | baseline | 0.012 | 0.015 | 0.00 | 0.72 | +49/−40/0:1 | 1.000 | nein | 1.000 | nein | 0.17 |
| 12 | medium | 0.026 | 0.026 | -0.03 | 0.06 | +53/−37 | 1.000 | nein | 0.763 | nein | 0.19 |
| 12 | stress | 0.342 | 0.276 | -0.81 | 0.02 | +63/−27 | 0.003 | ja **(abweichend)** | 1.000 | nein | 0.41 |
| 13 | baseline | 0.002 | 0.003 | -0.08 | 0.12 | +46/−43/0:1 | 1.000 | nein | 1.000 | nein | 0.01 |
| 13 | medium | -0.073 | -0.074 | 0.08 | -0.08 | +22/−68 | < 0.001 | ja | < 0.001 | ja | -0.58 |
| 13 | stress | 0.266 | 0.273 | 0.03 | -0.27 | +77/−13 | < 0.001 | ja | < 0.001 | ja | 0.72 |

### Block 1, je Test, cpu_seconds_total

| Nr. | Laststufe | Median-Diff (s) | Hodges-Lehmann (s) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.027 | -0.027 | 0.14 | 0.87 | +3/−87 | < 0.001 | ja | < 0.001 | ja | -0.97 |
| 1 | medium | -0.155 | -0.151 | 0.54 | 0.83 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | stress | -1.585 | -1.567 | 0.46 | 1.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | 0.016 | 0.017 | 0.19 | 0.50 | +89/−1 | < 0.001 | ja | < 0.001 | ja | 0.97 |
| 2 | medium | 0.068 | 0.070 | 0.31 | 0.81 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | stress | 0.431 | 0.432 | 0.02 | 0.50 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | -0.084 | -0.083 | 0.29 | 0.85 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -0.403 | -0.400 | 0.50 | 0.78 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -4.003 | -3.993 | 0.20 | 1.29 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -0.140 | -0.139 | 0.13 | 0.54 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -0.115 | -0.113 | 0.34 | 1.44 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -0.301 | -0.299 | 0.09 | 0.35 | +7/−83 | < 0.001 | ja | < 0.001 | ja | -0.83 |
| 5 | baseline | -0.006 | -0.006 | -0.27 | -0.40 | +17/−73 | < 0.001 | ja | < 0.001 | ja | -0.66 |
| 5 | medium | 0.004 | 0.004 | 0.07 | -0.07 | +56/−34 | 0.105 | nein | 0.291 | nein | 0.25 |
| 5 | stress | -0.062 | -0.076 | -0.52 | 0.18 | +15/−75 | < 0.001 | ja | < 0.001 | ja | -0.63 |
| 6 | baseline | 0.002 | 0.003 | 0.29 | 0.76 | +60/−30 | 0.012 | ja | < 0.001 | ja | 0.28 |
| 6 | medium | 0.001 | 0.001 | 0.09 | -0.24 | +49/−41 | 0.492 | nein | 1.000 | nein | 0.01 |
| 6 | stress | -0.006 | -0.007 | -0.07 | 0.00 | +39/−51 | 0.492 | nein | 1.000 | nein | -0.03 |
| 7 | baseline | -0.058 | -0.058 | -0.20 | 0.93 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -0.258 | -0.257 | -0.01 | 0.52 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -2.481 | -2.480 | -0.03 | -0.17 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -0.155 | -0.155 | 0.08 | -0.83 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -0.190 | -0.190 | -0.17 | 0.87 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -0.760 | -0.756 | 0.18 | 0.08 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.149 | -0.149 | -0.02 | -0.28 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -0.198 | -0.197 | 0.17 | -0.31 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -0.108 | -0.123 | -0.54 | -0.26 | +11/−79 | < 0.001 | ja | < 0.001 | ja | -0.74 |
| 10 | baseline | -0.184 | -0.185 | -0.20 | -0.10 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | medium | -0.201 | -0.200 | 0.23 | 0.43 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | stress | -0.287 | -0.287 | -0.00 | -1.37 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | baseline | -0.114 | -0.113 | 0.14 | 1.01 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -0.397 | -0.395 | 0.19 | 1.23 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -4.091 | -4.062 | 0.49 | 1.24 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | 0.002 | 0.002 | -0.08 | 0.28 | +57/−33 | 0.074 | nein **(abweichend)** | 0.031 | ja | 0.20 |
| 12 | medium | 0.014 | 0.016 | 0.31 | 0.19 | +75/−15 | < 0.001 | ja | < 0.001 | ja | 0.70 |
| 12 | stress | 0.023 | 0.012 | -0.76 | -0.05 | +56/−34 | 0.105 | nein | 1.000 | nein | 0.14 |
| 13 | baseline | 0.042 | 0.042 | -0.20 | 0.01 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | medium | 0.214 | 0.214 | 0.11 | -0.74 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | stress | 1.988 | 1.987 | 0.00 | -2.09 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |

### Block 1, je Test, working_set_peak_bytes_total

| Nr. | Laststufe | Median-Diff (MiB) | Hodges-Lehmann (MiB) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -337.4 | -337.3 | -0.03 | 0.58 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | medium | -348.9 | -348.9 | 0.27 | -0.63 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | stress | -335.5 | -335.5 | 0.08 | 0.49 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | 8.4 | 8.3 | -0.08 | -0.02 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | medium | 13.6 | 13.4 | -0.51 | -1.32 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | stress | 15.6 | 15.7 | -0.00 | 0.35 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | -1037.6 | -1037.5 | 0.13 | 0.45 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -1035.5 | -1035.4 | -0.01 | 0.46 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -1027.9 | -1027.8 | -0.01 | 0.07 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -45.1 | -45.1 | -0.02 | -0.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -40.9 | -41.2 | -0.57 | -1.24 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -40.0 | -39.9 | 0.28 | 0.14 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 5 | baseline | 8.3 | 8.4 | 0.12 | 0.00 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 5 | medium | -0.6 | -0.6 | 0.13 | 0.23 | +16/−74 | < 0.001 | ja | < 0.001 | ja | -0.33 |
| 5 | stress | -3.9 | -3.6 | 0.13 | 0.32 | +4/−86 | < 0.001 | ja | < 0.001 | ja | -0.92 |
| 6 | baseline | -1.2 | -1.2 | 0.14 | 0.22 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -0.54 |
| 6 | medium | -0.9 | -0.9 | 0.04 | -0.76 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -0.42 |
| 6 | stress | -1.6 | -1.6 | 0.00 | 0.26 | +5/−84/0:1 | < 0.001 | ja | < 0.001 | ja | -0.82 |
| 7 | baseline | -713.7 | -714.3 | -0.05 | -0.27 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -712.2 | -712.6 | -0.19 | -0.08 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -752.1 | -751.6 | 0.12 | 0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -55.8 | -55.8 | 0.01 | 0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -54.1 | -54.1 | -0.16 | 0.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -59.3 | -59.3 | -0.25 | -0.12 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -43.1 | -43.1 | 0.06 | -0.28 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -40.9 | -40.8 | 0.25 | 0.19 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -38.9 | -38.8 | 0.11 | 0.33 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | baseline | -33.2 | -33.2 | 0.12 | 1.35 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | medium | -2.7 | -2.6 | 0.34 | 1.65 | +1/−89 | < 0.001 | ja | < 0.001 | ja | -0.21 |
| 10 | stress | -28.3 | -28.4 | -0.24 | 0.42 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | baseline | -1020.3 | -1015.9 | 0.79 | 0.35 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -1035.0 | -1036.2 | -0.06 | -0.11 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -1036.3 | -1036.3 | 0.01 | -0.15 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | 3.0 | 3.0 | 0.02 | 0.02 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 0.90 |
| 12 | medium | 2.1 | 2.0 | -0.21 | -1.56 | +78/−12 | < 0.001 | ja | < 0.001 | ja | 0.67 |
| 12 | stress | 7.1 | 7.4 | 0.25 | 0.00 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | baseline | 350.8 | 349.5 | -0.75 | -0.92 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | medium | 350.3 | 350.3 | -0.06 | -0.81 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | stress | 362.7 | 362.7 | -0.25 | -2.47 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |

### Block 1, je Test, connect_mean_ms

| Nr. | Laststufe | Median-Diff (ms) | Hodges-Lehmann (ms) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.200 | -0.200 | 0.00 | -0.09 | +20/−61/0:9 | < 0.001 | ja | < 0.001 | ja | -0.51 |
| 1 | medium | -0.260 | -0.250 | 0.20 | 0.18 | +9/−79/0:2 | < 0.001 | ja | < 0.001 | ja | -0.81 |
| 1 | stress | -0.258 | -0.259 | -0.09 | 0.36 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | -0.100 | -0.100 | 0.00 | -0.18 | +31/−53/0:6 | 0.214 | nein | 0.076 | nein | -0.25 |
| 2 | medium | -0.120 | -0.110 | 0.17 | 0.01 | +24/−66 | < 0.001 | ja | < 0.001 | ja | -0.48 |
| 2 | stress | -0.378 | -0.381 | -0.10 | -0.60 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | baseline | -6.100 | -6.150 | -0.33 | -0.17 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -5.780 | -5.760 | 0.26 | 0.08 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -5.572 | -5.571 | -0.05 | -0.12 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -0.350 | -0.350 | 0.00 | -0.21 | +3/−83/0:4 | < 0.001 | ja | < 0.001 | ja | -0.83 |
| 4 | medium | -0.360 | -0.380 | -0.27 | 0.05 | +0/−89/0:1 | < 0.001 | ja | < 0.001 | ja | -0.95 |
| 4 | stress | -0.734 | -0.731 | 0.08 | 0.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 5 | baseline | -0.100 | -0.100 | 0.00 | 0.18 | +24/−53/0:13 | 0.018 | ja | 0.010 | ja | -0.33 |
| 5 | medium | -0.020 | -0.020 | -0.09 | -0.14 | +39/−47/0:4 | 1.000 | nein | 0.998 | nein | -0.17 |
| 5 | stress | -0.032 | -0.026 | 0.17 | -0.16 | +37/−53 | 0.708 | nein **(abweichend)** | 0.032 | ja | -0.27 |
| 6 | baseline | 0.100 | 0.050 | -0.33 | -0.24 | +50/−32/0:8 | 0.478 | nein | 0.444 | nein | 0.16 |
| 6 | medium | 0.040 | 0.030 | -0.14 | -0.31 | +51/−36/0:3 | 0.708 | nein | 0.755 | nein | 0.11 |
| 6 | stress | 0.012 | 0.004 | -0.22 | -0.13 | +50/−40 | 1.000 | nein | 1.000 | nein | 0.03 |
| 7 | baseline | -6.000 | -6.000 | 0.00 | -0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -5.460 | -5.460 | -0.09 | 0.74 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -5.356 | -5.356 | 0.06 | -0.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -0.250 | -0.250 | 0.00 | 0.20 | +10/−75/0:5 | < 0.001 | ja | < 0.001 | ja | -0.66 |
| 8 | medium | -0.300 | -0.300 | -0.11 | 0.41 | +7/−83 | < 0.001 | ja | < 0.001 | ja | -0.85 |
| 8 | stress | -0.333 | -0.330 | 0.18 | -0.10 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.100 | -0.050 | 0.50 | -0.03 | +36/−48/0:6 | 0.919 | nein | 1.000 | nein | -0.11 |
| 9 | medium | -0.040 | -0.020 | 0.38 | 0.15 | +34/−50/0:6 | 0.708 | nein | 1.000 | nein | -0.11 |
| 9 | stress | -0.009 | -0.005 | -0.00 | 0.30 | +39/−48/0:3 | 1.000 | nein | 1.000 | nein | -0.03 |
| 10 | baseline | -0.100 | -0.100 | 0.00 | -0.07 | +26/−52/0:12 | 0.052 | nein | 0.147 | nein | -0.23 |
| 10 | medium | -0.070 | -0.060 | 0.18 | -0.17 | +29/−58/0:3 | 0.032 | ja | 0.018 | ja | -0.28 |
| 10 | stress | -0.032 | -0.037 | -0.01 | 4.33 | +27/−63 | 0.003 | ja | 0.002 | ja | -0.37 |
| 11 | baseline | -6.200 | -6.200 | -0.00 | -0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -5.720 | -5.700 | 0.15 | 0.69 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -5.610 | -5.602 | 0.19 | 0.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | 0.100 | 0.050 | -0.07 | -0.36 | +49/−30/0:11 | 0.379 | nein | 0.246 | nein | 0.19 |
| 12 | medium | 0.060 | 0.050 | -0.26 | 2.47 | +55/−32/0:3 | 0.196 | nein | 0.147 | nein | 0.22 |
| 12 | stress | 0.079 | 0.074 | -0.16 | -0.23 | +76/−14 | < 0.001 | ja | < 0.001 | ja | 0.58 |
| 13 | baseline | 0.200 | 0.200 | -0.00 | -0.01 | +60/−18/0:12 | < 0.001 | ja | < 0.001 | ja | 0.53 |
| 13 | medium | 0.180 | 0.190 | 0.19 | 0.09 | +81/−9 | < 0.001 | ja | < 0.001 | ja | 0.80 |
| 13 | stress | -0.089 | -0.080 | 0.32 | -0.02 | +13/−77 | < 0.001 | ja | < 0.001 | ja | -0.77 |

### Block 2, Übersicht

| Messgröße | Tests | beide signifikant | nur Wilcoxon | nur Vorzeichentest | keiner | Bowley-Schiefe < 0,1 / < 0,3 / < 0,5 / ab 0,5 | Momenten-Schiefe < 0,5 / < 1 / < 2 / ab 2 | Abstand Median zu Hodges-Lehmann in IQR < 0,05 / < 0,1 / < 0,25 / ab 0,25 | stark schief (Bowley ab 0,5), davon alle Differenzen gleich gerichtet |
|---|---|---|---|---|---|---|---|---|---|
| latency_mean_ms | 39 | 24 | 1 | 0 | 14 | 20 / 15 / 3 / 1 | 31 / 4 / 4 / 0 | 24 / 10 / 5 / 0 | 1, 0 |
| cpu_seconds_total | 39 | 38 | 0 | 0 | 1 | 9 / 25 / 3 / 2 | 19 / 5 / 14 / 1 | 17 / 10 / 11 / 1 | 2, 2 |
| working_set_peak_bytes_total | 39 | 39 | 0 | 0 | 0 | 17 / 13 / 8 / 1 | 27 / 7 / 3 / 2 | 18 / 12 / 8 / 1 | 1, 1 |
| connect_mean_ms | 39 | 27 | 0 | 4 | 8 | 18 / 15 / 6 / 0 | 34 / 3 / 0 / 2 | 24 / 10 / 5 / 0 | 0, 0 |

Unterschiedliche Testentscheide: 5. Gegensätzliche Richtungen (Median gegen Hodges-Lehmann oder Wilcoxon gegen Vorzeichentest): 6. Signifikante Tests, deren Median gegen die Richtung des Wilcoxon-Tests zeigt: 0.

### Block 2, je Test, latency_mean_ms

| Nr. | Laststufe | Median-Diff (ms) | Hodges-Lehmann (ms) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 0.010 | 0.013 | 0.18 | 0.20 | +48/−41/0:1 | 1.000 | nein | 1.000 | nein | 0.05 |
| 1 | medium | 0.052 | 0.046 | -0.21 | -0.01 | +60/−30 | 0.033 | ja | < 0.001 | ja | 0.35 |
| 1 | stress | 1.701 | 1.732 | 0.09 | 1.26 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | baseline | 0.002 | -0.002 | -0.04 | -0.18 | +46/−43/0:1 | 1.000 | nein | 1.000 | nein | -0.05 |
| 2 | medium | -0.115 | -0.115 | 0.01 | -0.18 | +11/−79 | < 0.001 | ja | < 0.001 | ja | -0.72 |
| 2 | stress | 1.148 | 1.181 | 0.16 | 1.32 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | 0.012 | 0.000 | -0.13 | -0.13 | +48/−41/0:1 | 1.000 | nein | 1.000 | nein | -0.02 |
| 3 | medium | 0.003 | 0.009 | 0.07 | -0.36 | +47/−43 | 1.000 | nein | 1.000 | nein | 0.06 |
| 3 | stress | 1.575 | 1.607 | 0.05 | 1.91 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 4 | baseline | -2.097 | -2.097 | -0.05 | 0.71 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -2.226 | -2.225 | -0.02 | 0.13 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -2.667 | -2.511 | 0.48 | 0.86 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -0.99 |
| 5 | baseline | 0.017 | -0.004 | -0.51 | -0.27 | +49/−41 | 1.000 | nein | 1.000 | nein | -0.04 |
| 5 | medium | -0.011 | -0.011 | -0.04 | 0.13 | +41/−49 | 1.000 | nein | 1.000 | nein | -0.08 |
| 5 | stress | 1.082 | 1.089 | 0.23 | -0.23 | +76/−14 | < 0.001 | ja | < 0.001 | ja | 0.75 |
| 6 | baseline | -0.004 | -0.003 | -0.02 | 0.22 | +43/−47 | 1.000 | nein | 1.000 | nein | -0.03 |
| 6 | medium | 0.024 | 0.023 | 0.01 | -0.04 | +50/−40 | 1.000 | nein | 1.000 | nein | 0.11 |
| 6 | stress | -0.545 | -0.502 | 0.30 | 0.09 | +21/−69 | < 0.001 | ja | 0.010 | ja | -0.54 |
| 7 | baseline | -0.001 | 0.001 | 0.03 | 0.10 | +44/−45/0:1 | 1.000 | nein | 1.000 | nein | 0.03 |
| 7 | medium | 0.019 | 0.024 | 0.06 | -0.01 | +55/−34/0:1 | 0.401 | nein | 0.400 | nein | 0.19 |
| 7 | stress | -0.044 | -0.043 | -0.01 | -0.13 | +34/−56 | 0.342 | nein | 0.516 | nein | -0.22 |
| 8 | baseline | -1.995 | -1.983 | 0.11 | 1.49 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -2.123 | -2.121 | 0.06 | 0.45 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -4.022 | -3.970 | 0.24 | 0.58 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.977 | -0.977 | 0.08 | 0.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -1.027 | -1.012 | 0.21 | -0.21 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -1.301 | -1.320 | -0.27 | -0.18 | +11/−79 | < 0.001 | ja | < 0.001 | ja | -0.77 |
| 10 | baseline | -1.593 | -1.611 | -0.12 | -0.27 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | medium | -1.510 | -1.526 | -0.19 | -0.03 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | stress | -1.585 | -1.573 | 0.03 | -0.40 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | baseline | -0.626 | -0.643 | -0.16 | -0.42 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -0.402 | -0.444 | -0.24 | -0.12 | +5/−85 | < 0.001 | ja | < 0.001 | ja | -0.93 |
| 11 | stress | 1.262 | 1.284 | 0.04 | 0.43 | +87/−3 | < 0.001 | ja | < 0.001 | ja | 0.94 |
| 12 | baseline | 0.017 | 0.019 | 0.16 | -0.09 | +56/−33/0:1 | 0.269 | nein | 0.080 | nein | 0.24 |
| 12 | medium | 0.052 | 0.043 | -0.26 | -0.15 | +61/−29 | 0.017 | ja | 0.004 | ja | 0.34 |
| 12 | stress | 1.124 | 1.190 | 0.34 | 0.39 | +78/−12 | < 0.001 | ja | < 0.001 | ja | 0.72 |
| 13 | baseline | -0.001 | 0.000 | 0.07 | 0.33 | +43/−45/0:2 | 1.000 | nein | 1.000 | nein | 0.01 |
| 13 | medium | -0.043 | -0.040 | 0.05 | -0.28 | +31/−58/0:1 | 0.083 | nein **(abweichend)** | < 0.001 | ja | -0.34 |
| 13 | stress | -0.038 | -0.048 | -0.09 | 0.54 | +42/−48 | 1.000 | nein | 1.000 | nein | -0.12 |

### Block 2, je Test, cpu_seconds_total

| Nr. | Laststufe | Median-Diff (s) | Hodges-Lehmann (s) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.027 | -0.027 | 0.28 | 1.52 | +1/−89 | < 0.001 | ja | < 0.001 | ja | -0.98 |
| 1 | medium | -0.145 | -0.144 | 0.20 | 1.07 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | stress | -1.514 | -1.497 | 0.59 | 1.23 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | 0.017 | 0.018 | 0.29 | 1.10 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 0.98 |
| 2 | medium | 0.066 | 0.071 | 0.48 | 0.35 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | stress | 0.389 | 0.394 | 0.14 | 0.31 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | -0.090 | -0.090 | 0.17 | 3.72 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -0.409 | -0.402 | 0.61 | 1.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -4.108 | -4.097 | 0.30 | 1.89 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -0.137 | -0.137 | -0.10 | 0.31 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -0.124 | -0.120 | 0.25 | 0.81 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -0.328 | -0.316 | 0.18 | 0.57 | +9/−81 | < 0.001 | ja | < 0.001 | ja | -0.83 |
| 5 | baseline | -0.005 | -0.005 | -0.01 | -0.48 | +19/−71 | < 0.001 | ja | < 0.001 | ja | -0.54 |
| 5 | medium | -0.004 | -0.005 | -0.20 | 0.38 | +28/−62 | 0.001 | ja | 0.011 | ja | -0.39 |
| 5 | stress | 0.108 | 0.104 | 0.15 | -0.34 | +75/−15 | < 0.001 | ja | < 0.001 | ja | 0.70 |
| 6 | baseline | -0.003 | -0.004 | -0.03 | -1.07 | +26/−64 | < 0.001 | ja | < 0.001 | ja | -0.45 |
| 6 | medium | 0.010 | 0.009 | -0.13 | 0.19 | +60/−30 | 0.004 | ja | 0.004 | ja | 0.37 |
| 6 | stress | -0.091 | -0.086 | 0.24 | 0.18 | +18/−72 | < 0.001 | ja | 0.001 | ja | -0.57 |
| 7 | baseline | -0.059 | -0.058 | 0.16 | 1.76 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -0.265 | -0.265 | 0.03 | 0.17 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -2.527 | -2.526 | 0.11 | 0.48 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -0.156 | -0.156 | -0.00 | -1.24 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -0.195 | -0.194 | 0.29 | 0.40 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -0.741 | -0.741 | -0.15 | 0.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.165 | -0.167 | -0.19 | -1.40 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -0.191 | -0.190 | 0.23 | -0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -0.221 | -0.220 | -0.04 | -0.16 | +10/−80 | < 0.001 | ja | < 0.001 | ja | -0.77 |
| 10 | baseline | -0.186 | -0.186 | 0.09 | 0.94 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | medium | -0.204 | -0.204 | -0.13 | 0.33 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | stress | -0.290 | -0.293 | -0.04 | -0.47 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | baseline | -0.102 | -0.097 | 0.49 | 1.47 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -0.414 | -0.411 | 0.24 | 1.28 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -4.102 | -4.083 | 0.21 | 0.84 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | -0.005 | -0.005 | 0.17 | 0.24 | +26/−64 | < 0.001 | ja | < 0.001 | ja | -0.52 |
| 12 | medium | -0.002 | -0.003 | -0.29 | 0.53 | +37/−53 | 0.113 | nein | 0.138 | nein | -0.13 |
| 12 | stress | 0.142 | 0.149 | 0.03 | 0.30 | +77/−13 | < 0.001 | ja | < 0.001 | ja | 0.71 |
| 13 | baseline | 0.042 | 0.042 | 0.04 | -1.63 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | medium | 0.210 | 0.210 | -0.14 | 0.09 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | stress | 1.974 | 1.970 | -0.14 | -1.88 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |

### Block 2, je Test, working_set_peak_bytes_total

| Nr. | Laststufe | Median-Diff (MiB) | Hodges-Lehmann (MiB) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -335.8 | -335.7 | 0.22 | 0.52 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | medium | -337.6 | -337.3 | 0.49 | 0.01 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 1 | stress | -334.3 | -334.2 | 0.13 | 0.24 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | 8.1 | 8.1 | 0.03 | -0.35 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | medium | 13.6 | 13.3 | -0.48 | -1.04 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 2 | stress | 15.6 | 15.6 | -0.16 | 0.47 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 3 | baseline | -1070.6 | -1070.2 | 0.32 | 0.70 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -1085.2 | -1085.3 | -0.04 | 0.10 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -1027.8 | -1027.2 | 0.12 | 0.11 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -44.9 | -44.9 | -0.12 | -0.02 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | medium | -39.5 | -39.7 | -0.35 | -1.32 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | stress | -38.8 | -38.9 | -0.28 | -0.92 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 5 | baseline | 3.4 | 3.4 | 0.06 | -0.01 | +89/−1 | < 0.001 | ja | < 0.001 | ja | 0.98 |
| 5 | medium | -1.6 | -1.6 | 0.05 | -0.07 | +2/−88 | < 0.001 | ja | < 0.001 | ja | -0.70 |
| 5 | stress | 3.9 | 3.9 | 0.02 | 0.35 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 6 | baseline | 4.3 | 4.2 | -0.06 | -0.35 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 6 | medium | -1.2 | -1.3 | -0.24 | -0.35 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -0.49 |
| 6 | stress | -1.4 | -1.3 | 0.17 | -0.19 | +11/−79 | < 0.001 | ja | < 0.001 | ja | -0.75 |
| 7 | baseline | -699.6 | -700.2 | -0.28 | -0.19 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -696.7 | -696.6 | 0.02 | 0.17 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -723.6 | -723.4 | 0.04 | 0.06 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -52.8 | -52.8 | -0.20 | -0.42 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | medium | -53.8 | -53.8 | 0.05 | -0.05 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | stress | -56.0 | -56.0 | -0.09 | 3.03 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -39.4 | -39.3 | -0.01 | 0.12 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | medium | -37.6 | -37.5 | 0.04 | 0.57 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | stress | -37.8 | -37.7 | -0.01 | -0.09 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | baseline | -19.9 | -19.8 | 0.10 | 1.87 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -0.96 |
| 10 | medium | -33.7 | -33.8 | -0.39 | 0.77 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 10 | stress | -2.5 | -2.2 | 0.13 | 0.35 | +24/−66 | < 0.001 | ja | < 0.001 | ja | -0.21 |
| 11 | baseline | -1028.4 | -1027.3 | 0.39 | 0.08 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -1027.4 | -1027.9 | -0.08 | -0.34 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -1069.1 | -1068.2 | 0.35 | -0.01 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | 7.9 | 8.0 | 0.19 | 0.03 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 12 | medium | 3.3 | 3.3 | -0.24 | 0.01 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 0.79 |
| 12 | stress | 3.7 | 3.5 | -0.31 | -0.39 | +87/−3 | < 0.001 | ja | < 0.001 | ja | 0.94 |
| 13 | baseline | 346.3 | 344.9 | -0.84 | -0.91 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | medium | 348.3 | 348.3 | -0.01 | -0.94 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |
| 13 | stress | 360.3 | 360.2 | -0.09 | -2.50 | +90/−0 | < 0.001 | ja | < 0.001 | ja | 1.00 |

### Block 2, je Test, connect_mean_ms

| Nr. | Laststufe | Median-Diff (ms) | Hodges-Lehmann (ms) | Bowley | Momente | Vorzeichen +/− | Vorzeichentest p (Holm) | Vorzeichentest signifikant | Wilcoxon p (Holm) | Wilcoxon signifikant | Cliff's δ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.150 | -0.150 | -0.25 | -0.19 | +18/−60/0:12 | < 0.001 | ja | < 0.001 | ja | -0.46 |
| 1 | medium | -0.260 | -0.260 | 0.00 | -0.25 | +5/−85 | < 0.001 | ja | < 0.001 | ja | -0.93 |
| 1 | stress | -0.228 | -0.227 | 0.09 | 0.06 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 2 | baseline | -0.100 | -0.100 | 0.20 | -0.38 | +32/−47/0:11 | 0.573 | nein | 0.131 | nein | -0.23 |
| 2 | medium | -0.080 | -0.090 | -0.25 | -0.09 | +17/−69/0:4 | < 0.001 | ja | < 0.001 | ja | -0.54 |
| 2 | stress | -0.396 | -0.389 | 0.24 | -0.34 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | baseline | -6.300 | -6.300 | -0.33 | -0.24 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | medium | -5.750 | -5.730 | 0.18 | 0.51 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 3 | stress | -5.746 | -5.747 | 0.02 | 0.22 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 4 | baseline | -0.400 | -0.400 | 0.33 | -0.12 | +5/−78/0:7 | < 0.001 | ja | < 0.001 | ja | -0.87 |
| 4 | medium | -0.420 | -0.420 | -0.11 | 0.41 | +1/−89 | < 0.001 | ja | < 0.001 | ja | -0.99 |
| 4 | stress | -0.709 | -0.708 | 0.09 | 0.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 5 | baseline | -0.200 | -0.200 | 0.00 | 0.08 | +20/−61/0:9 | < 0.001 | ja | < 0.001 | ja | -0.52 |
| 5 | medium | -0.040 | -0.040 | 0.00 | -0.16 | +27/−55/0:8 | 0.032 | ja **(abweichend)** | 0.137 | nein | -0.25 |
| 5 | stress | -0.022 | -0.023 | -0.05 | 0.03 | +33/−57 | 0.119 | nein | 0.109 | nein | -0.20 |
| 6 | baseline | -0.100 | -0.050 | 0.33 | 0.34 | +32/−49/0:9 | 0.449 | nein | 0.137 | nein | -0.21 |
| 6 | medium | 0.000 | 0.000 | 0.03 | 0.10 | +43/−40/0:7 | 1.000 | nein | 1.000 | nein | 0.07 |
| 6 | stress | -0.008 | -0.009 | 0.04 | 0.11 | +39/−51 | 0.738 | nein | 0.777 | nein | -0.10 |
| 7 | baseline | -6.100 | -6.100 | 0.20 | -0.20 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | medium | -5.660 | -5.630 | 0.14 | 0.03 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 7 | stress | -5.454 | -5.450 | 0.10 | -0.01 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 8 | baseline | -0.400 | -0.350 | 0.16 | 0.24 | +8/−76/0:6 | < 0.001 | ja | < 0.001 | ja | -0.75 |
| 8 | medium | -0.320 | -0.310 | 0.14 | 0.43 | +3/−85/0:2 | < 0.001 | ja | < 0.001 | ja | -0.90 |
| 8 | stress | -0.329 | -0.325 | 0.08 | -0.05 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 9 | baseline | -0.100 | -0.050 | 0.33 | 0.07 | +32/−50/0:8 | 0.419 | nein | 0.769 | nein | -0.14 |
| 9 | medium | -0.040 | -0.050 | -0.09 | 0.05 | +29/−56/0:5 | 0.045 | ja | 0.007 | ja | -0.35 |
| 9 | stress | -0.023 | -0.014 | 0.22 | 0.20 | +37/−52/0:1 | 0.573 | nein | 0.769 | nein | -0.14 |
| 10 | baseline | 0.000 | 0.000 | -0.20 | -7.48 | +42/−36/0:12 | 1.000 | nein | 1.000 | nein | -0.03 |
| 10 | medium | -0.100 | -0.080 | 0.23 | -0.07 | +28/−59/0:3 | 0.016 | ja | 0.019 | ja | -0.26 |
| 10 | stress | 0.044 | 0.034 | -0.05 | -5.09 | +58/−31/0:1 | 0.050 | ja **(abweichend)** | 0.109 | nein | 0.24 |
| 11 | baseline | -6.200 | -6.200 | 0.33 | 0.12 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | medium | -5.820 | -5.800 | 0.16 | 0.81 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 11 | stress | -5.687 | -5.684 | -0.01 | 0.50 | +0/−90 | < 0.001 | ja | < 0.001 | ja | -1.00 |
| 12 | baseline | -0.100 | -0.100 | 0.00 | 0.39 | +27/−54/0:9 | 0.040 | ja **(abweichend)** | 0.109 | nein | -0.24 |
| 12 | medium | 0.080 | 0.080 | 0.00 | -0.27 | +63/−21/0:6 | < 0.001 | ja | < 0.001 | ja | 0.39 |
| 12 | stress | 0.104 | 0.103 | -0.09 | 0.28 | +84/−6 | < 0.001 | ja | < 0.001 | ja | 0.85 |
| 13 | baseline | 0.100 | 0.100 | -0.07 | -0.16 | +55/−26/0:9 | 0.022 | ja **(abweichend)** | 0.071 | nein | 0.24 |
| 13 | medium | 0.180 | 0.170 | -0.25 | 0.08 | +77/−13 | < 0.001 | ja | < 0.001 | ja | 0.72 |
| 13 | stress | -0.091 | -0.076 | 0.47 | 0.01 | +7/−81/0:2 | < 0.001 | ja | < 0.001 | ja | -0.81 |

## Zeitliche Diagnose der Paardifferenzen (beschreibend, kein Signifikanznachweis)

Die Diagnose beschreibt den zeitlichen Verlauf der gepaarten Differenzen innerhalb einer Kampagne (DECISIONS.md 5.8). Sie ist kein Test auf Unabhängigkeit und bestätigt keine Testentscheidung. Die Wilcoxon-Tests mit Holm-Korrektur bleiben unverändert die vorab festgelegte Entscheidungsregel, bei serieller Abhängigkeit liefern ihre p-Werte aber keine gesichert kalibrierte Inferenz. Die Grenze 2/√n mit der tatsächlichen Zahl gültiger Paare ist eine Heuristik. „Reststruktur“ heißt, die Autokorrelation erster Ordnung liegt auch nach Entfernen eines linearen Trends über der Grenze, was auch ein nichtlinearer Verlauf auslösen kann. „Nur linearer Trend“ heißt, sie liegt nur vor der Trendbereinigung darüber. „Ohne Befund“ ist kein Nachweis von Unabhängigkeit. Fehlende Paare bleiben Lücken in den echten Laufnummern. In die Autokorrelation gehen nur Paare mit aufeinanderfolgender Laufnummer ein. Die Hälften trennt die feste Laufnummer 50. „Nicht bestimmbar“ steht bei konstanten Reihen, unter 20 gültigen Paaren und unter 19 Nachbarpaaren.

### Block 1, Übersicht

| Messgröße | Diagnosen | ohne Befund | nur linearer Trend | Reststruktur | nicht bestimmbar | mit Lücken |
|---|---|---|---|---|---|---|
| latency_mean_ms | 39 | 36 | 0 | 3 | 0 | 0 |
| cpu_seconds_total | 39 | 30 | 6 | 3 | 0 | 0 |
| working_set_peak_bytes_total | 39 | 10 | 6 | 23 | 0 | 0 |
| connect_mean_ms | 39 | 36 | 0 | 3 | 0 | 0 |

Überschneidung mit den nach Holm signifikanten Tests der Hauptauswertung. Das ist nur eine Zählung und bestätigt keine Entscheidung.

| Messgröße | ohne Befund | nur linearer Trend | Reststruktur | nicht bestimmbar |
|---|---|---|---|---|
| latency_mean_ms | 23 | 0 | 3 | 0 |
| cpu_seconds_total | 26 | 6 | 3 | 0 |
| working_set_peak_bytes_total | 10 | 6 | 23 | 0 |
| connect_mean_ms | 27 | 0 | 1 | 0 |

### Block 1, je Test, latency_mean_ms

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (ms) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | 0.19 | 0.18 | 0.01 | 45 | 45 | -0.023 | ohne Befund |
| 1 | medium | 90 | 89 | 0 | 0.21 | -0.11 | -0.11 | 0.00 | 45 | 45 | 0.005 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | 0.00 | -0.03 | 0.03 | 45 | 45 | 0.067 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.08 | 0.02 | 45 | 45 | 0.000 | ohne Befund |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | 0.051 | ohne Befund |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.20 | 0.19 | 0.00 | 45 | 45 | -0.095 | ohne Befund |
| 3 | baseline | 90 | 89 | 0 | 0.21 | -0.03 | -0.03 | 0.00 | 45 | 45 | 0.005 | ohne Befund |
| 3 | medium | 90 | 89 | 0 | 0.21 | -0.08 | -0.10 | 0.02 | 45 | 45 | -0.005 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.00 | 45 | 45 | -0.019 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | -0.18 | -0.19 | 0.00 | 45 | 45 | -0.037 | ohne Befund |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.02 | 0.01 | 0.01 | 45 | 45 | 0.022 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | -0.06 | -0.08 | 0.02 | 45 | 45 | 0.115 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | -0.10 | -0.11 | 0.01 | 45 | 45 | -0.015 | ohne Befund |
| 5 | medium | 90 | 89 | 0 | 0.21 | -0.02 | -0.05 | 0.02 | 45 | 45 | 0.039 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.00 | 45 | 45 | 0.079 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | -0.13 | -0.13 | 0.00 | 45 | 45 | -0.008 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | 0.012 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.11 | 0.11 | 0.00 | 45 | 45 | -0.012 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.00 | 45 | 45 | -0.020 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | 0.05 | 0.05 | 0.01 | 45 | 45 | 0.019 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | -0.27 | -0.27 | 0.00 | 45 | 45 | 0.032 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.08 | -0.14 | 0.05 | 45 | 45 | 0.090 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | -0.02 | -0.02 | 0.00 | 45 | 45 | -0.007 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.07 | -0.07 | 0.00 | 45 | 45 | -0.028 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | 0.035 | ohne Befund |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.14 | 0.11 | 0.06 | 45 | 45 | 0.012 | ohne Befund |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.15 | 0.15 | 0.00 | 45 | 45 | 0.152 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.26 | 0.26 | 0.00 | 45 | 45 | 0.013 | Reststruktur |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.32 | 0.32 | 0.00 | 45 | 45 | -0.009 | Reststruktur |
| 10 | stress | 90 | 89 | 0 | 0.21 | 0.02 | 0.02 | 0.00 | 45 | 45 | -0.030 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.00 | 45 | 45 | -0.050 | ohne Befund |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.35 | 0.23 | 0.16 | 45 | 45 | -0.161 | Reststruktur |
| 11 | stress | 90 | 89 | 0 | 0.21 | -0.16 | -0.17 | 0.01 | 45 | 45 | 0.250 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | -0.05 | -0.06 | 0.02 | 45 | 45 | -0.043 | ohne Befund |
| 12 | medium | 90 | 89 | 0 | 0.21 | -0.16 | -0.16 | 0.00 | 45 | 45 | -0.009 | ohne Befund |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.09 | 0.07 | 0.03 | 45 | 45 | 0.178 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | 0.05 | 0.05 | 0.00 | 45 | 45 | -0.010 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | -0.13 | -0.13 | 0.00 | 45 | 45 | 0.004 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | -0.14 | -0.15 | 0.00 | 45 | 45 | 0.020 | ohne Befund |

### Block 1, je Test, cpu_seconds_total

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (s) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | 0.28 | 0.08 | 0.23 | 45 | 45 | -0.005 | nur linearer Trend |
| 1 | medium | 90 | 89 | 0 | 0.21 | -0.03 | -0.05 | 0.01 | 45 | 45 | -0.004 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | -0.02 | -0.03 | 0.01 | 45 | 45 | -0.014 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | 0.38 | 0.11 | 0.31 | 45 | 45 | -0.007 | nur linearer Trend |
| 2 | medium | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.25 | 0.22 | 0.03 | 45 | 45 | -0.057 | Reststruktur |
| 3 | baseline | 90 | 89 | 0 | 0.21 | 0.34 | 0.17 | 0.23 | 45 | 45 | -0.006 | nur linearer Trend |
| 3 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | 0.001 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.03 | -0.01 | 0.05 | 45 | 45 | -0.071 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | 0.25 | 0.17 | 0.12 | 45 | 45 | -0.003 | nur linearer Trend |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.10 | -0.06 | 0.15 | 45 | 45 | -0.007 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | -0.09 | -0.11 | 0.02 | 45 | 45 | -0.045 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | 0.09 | 0.02 | 0.06 | 45 | 45 | 0.002 | ohne Befund |
| 5 | medium | 90 | 89 | 0 | 0.21 | 0.05 | 0.05 | 0.00 | 45 | 45 | 0.002 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.00 | 45 | 45 | -0.018 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | -0.00 | -0.04 | 0.03 | 45 | 45 | -0.003 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | -0.07 | -0.07 | 0.00 | 45 | 45 | -0.002 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.08 | 0.08 | 0.01 | 45 | 45 | -0.008 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | 0.16 | 0.13 | 0.03 | 45 | 45 | 0.001 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | 0.00 | -0.00 | 0.00 | 45 | 45 | -0.000 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | -0.08 | -0.08 | 0.01 | 45 | 45 | 0.010 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.03 | -0.04 | 0.00 | 45 | 45 | 0.001 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.02 | -0.01 | 0.03 | 45 | 45 | -0.000 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.10 | -0.10 | 0.00 | 45 | 45 | -0.002 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.36 | 0.19 | 0.21 | 45 | 45 | -0.003 | nur linearer Trend |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.19 | 0.05 | 0.16 | 45 | 45 | 0.009 | ohne Befund |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.06 | 0.05 | 0.01 | 45 | 45 | 0.055 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.03 | 0.02 | 0.02 | 45 | 45 | -0.000 | ohne Befund |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | 0.03 | 0.01 | 0.02 | 45 | 45 | -0.021 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.35 | 0.27 | 0.11 | 45 | 45 | -0.005 | Reststruktur |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.46 | 0.19 | 0.37 | 45 | 45 | -0.024 | nur linearer Trend |
| 11 | stress | 90 | 89 | 0 | 0.21 | -0.07 | -0.07 | 0.00 | 45 | 45 | -0.025 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.05 | 0.04 | 0.01 | 45 | 45 | 0.002 | ohne Befund |
| 12 | medium | 90 | 89 | 0 | 0.21 | 0.23 | 0.22 | 0.00 | 45 | 45 | -0.007 | Reststruktur |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.12 | 0.08 | 0.04 | 45 | 45 | 0.042 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | 0.03 | 0.02 | 0.01 | 45 | 45 | -0.001 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.01 | 45 | 45 | -0.007 | ohne Befund |

### Block 1, je Test, working_set_peak_bytes_total

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (MiB) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | 0.92 | 0.90 | 0.32 | 45 | 45 | -1.4 | Reststruktur |
| 1 | medium | 90 | 89 | 0 | 0.21 | 0.81 | 0.80 | 0.04 | 45 | 45 | -0.6 | Reststruktur |
| 1 | stress | 90 | 89 | 0 | 0.21 | 0.18 | 0.11 | 0.10 | 45 | 45 | -0.8 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | 0.90 | 0.11 | 0.91 | 45 | 45 | 1.8 | nur linearer Trend |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.91 | 0.84 | 0.66 | 45 | 45 | 1.9 | Reststruktur |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.26 | 0.26 | 0.00 | 45 | 45 | 0.2 | Reststruktur |
| 3 | baseline | 90 | 89 | 0 | 0.21 | 0.95 | 0.76 | 0.95 | 45 | 45 | -5.9 | Reststruktur |
| 3 | medium | 90 | 89 | 0 | 0.21 | 0.95 | 0.78 | 0.95 | 45 | 45 | -11.3 | Reststruktur |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.96 | 0.04 | 0.99 | 45 | 45 | -10.4 | nur linearer Trend |
| 4 | baseline | 90 | 89 | 0 | 0.21 | 0.88 | -0.11 | 0.92 | 45 | 45 | 2.0 | nur linearer Trend |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.91 | 0.82 | 0.71 | 45 | 45 | 2.0 | Reststruktur |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.38 | 0.36 | 0.03 | 45 | 45 | -0.1 | Reststruktur |
| 5 | baseline | 90 | 89 | 0 | 0.21 | 0.94 | 0.16 | 0.97 | 45 | 45 | -3.1 | nur linearer Trend |
| 5 | medium | 90 | 89 | 0 | 0.21 | 0.61 | 0.56 | 0.14 | 45 | 45 | 0.4 | Reststruktur |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.17 | 0.04 | 0.13 | 45 | 45 | -1.5 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | 0.03 | 0.01 | 0.02 | 45 | 45 | -0.1 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | -0.22 | -0.22 | 0.01 | 45 | 45 | 0.1 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.18 | 0.17 | 0.01 | 45 | 45 | 0.3 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | 0.97 | 0.90 | 0.98 | 45 | 45 | -9.8 | Reststruktur |
| 7 | medium | 90 | 89 | 0 | 0.21 | 0.97 | 0.83 | 0.94 | 45 | 45 | -7.7 | Reststruktur |
| 7 | stress | 90 | 89 | 0 | 0.21 | 0.97 | 0.55 | 0.99 | 45 | 45 | -10.4 | Reststruktur |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | 0.0 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | -0.10 | -0.11 | 0.00 | 45 | 45 | 0.1 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.11 | -0.11 | 0.00 | 45 | 45 | 0.1 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.87 | 0.75 | 0.62 | 45 | 45 | 3.7 | Reststruktur |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.54 | 0.45 | 0.14 | 45 | 45 | 1.3 | Reststruktur |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.47 | 0.47 | 0.01 | 45 | 45 | 1.2 | Reststruktur |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.52 | 0.49 | 0.06 | 45 | 45 | -0.2 | Reststruktur |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.13 | 0.11 | 0.05 | 45 | 45 | 0.2 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | 0.57 | 0.04 | 0.58 | 45 | 45 | 1.2 | nur linearer Trend |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.96 | 0.87 | 0.93 | 45 | 45 | -12.7 | Reststruktur |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.94 | 0.83 | 0.54 | 45 | 45 | -9.5 | Reststruktur |
| 11 | stress | 90 | 89 | 0 | 0.21 | 0.93 | 0.77 | 0.83 | 45 | 45 | -6.2 | Reststruktur |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.58 | -0.20 | 0.66 | 45 | 45 | 0.7 | nur linearer Trend |
| 12 | medium | 90 | 89 | 0 | 0.21 | 0.90 | 0.86 | 0.39 | 45 | 45 | 0.7 | Reststruktur |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.12 | 0.10 | 0.02 | 45 | 45 | -0.1 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | 0.96 | 0.92 | 0.80 | 45 | 45 | 3.6 | Reststruktur |
| 13 | medium | 90 | 89 | 0 | 0.21 | 0.89 | 0.71 | 0.80 | 45 | 45 | 2.5 | Reststruktur |
| 13 | stress | 90 | 89 | 0 | 0.21 | 0.63 | 0.55 | 0.27 | 45 | 45 | 0.4 | Reststruktur |

### Block 1, je Test, connect_mean_ms

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (ms) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | -0.09 | -0.09 | 0.00 | 45 | 45 | -0.100 | ohne Befund |
| 1 | medium | 90 | 89 | 0 | 0.21 | -0.06 | -0.09 | 0.03 | 45 | 45 | -0.020 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | -0.02 | -0.12 | 0.11 | 45 | 45 | -0.044 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.01 | -0.00 | 0.02 | 45 | 45 | -0.020 | ohne Befund |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.06 | -0.03 | 0.10 | 45 | 45 | -0.024 | ohne Befund |
| 3 | baseline | 90 | 89 | 0 | 0.21 | 0.07 | 0.04 | 0.03 | 45 | 45 | -0.100 | ohne Befund |
| 3 | medium | 90 | 89 | 0 | 0.21 | 0.01 | -0.01 | 0.02 | 45 | 45 | 0.040 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.07 | -0.05 | 0.12 | 45 | 45 | -0.038 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.07 | 0.01 | 45 | 45 | -0.100 | ohne Befund |
| 4 | medium | 90 | 89 | 0 | 0.21 | -0.16 | -0.19 | 0.02 | 45 | 45 | 0.060 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.07 | -0.01 | 0.09 | 45 | 45 | -0.026 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | 0.100 | ohne Befund |
| 5 | medium | 90 | 89 | 0 | 0.21 | 0.00 | 0.00 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.02 | -0.01 | 0.02 | 45 | 45 | -0.034 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | -0.14 | -0.14 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | -0.03 | -0.03 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.29 | 0.29 | 0.00 | 45 | 45 | 0.030 | Reststruktur |
| 7 | baseline | 90 | 89 | 0 | 0.21 | -0.00 | -0.04 | 0.03 | 45 | 45 | -0.000 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | -0.05 | -0.06 | 0.00 | 45 | 45 | 0.020 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | 0.03 | 0.02 | 0.01 | 45 | 45 | -0.006 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.16 | -0.18 | 0.01 | 45 | 45 | 0.100 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.24 | 0.24 | 0.00 | 45 | 45 | 0.040 | Reststruktur |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.13 | -0.14 | 0.01 | 45 | 45 | 0.004 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.000 | ohne Befund |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.21 | 0.21 | 0.00 | 45 | 45 | 0.000 | Reststruktur |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.08 | 0.08 | 0.00 | 45 | 45 | -0.014 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.02 | 0.02 | 0.00 | 45 | 45 | 0.020 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | -0.26 | -0.26 | 0.00 | 45 | 45 | -0.014 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | -0.14 | -0.16 | 0.01 | 45 | 45 | 0.000 | ohne Befund |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.00 | 0.02 | 45 | 45 | 0.060 | ohne Befund |
| 11 | stress | 90 | 89 | 0 | 0.21 | -0.09 | -0.12 | 0.02 | 45 | 45 | -0.032 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.06 | 0.05 | 0.02 | 45 | 45 | -0.000 | ohne Befund |
| 12 | medium | 90 | 89 | 0 | 0.21 | 0.04 | 0.02 | 0.02 | 45 | 45 | 0.040 | ohne Befund |
| 12 | stress | 90 | 89 | 0 | 0.21 | -0.07 | -0.08 | 0.01 | 45 | 45 | 0.022 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | -0.06 | -0.07 | 0.01 | 45 | 45 | -0.020 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | -0.13 | -0.13 | 0.00 | 45 | 45 | -0.002 | ohne Befund |

### Block 2, Übersicht

| Messgröße | Diagnosen | ohne Befund | nur linearer Trend | Reststruktur | nicht bestimmbar | mit Lücken |
|---|---|---|---|---|---|---|
| latency_mean_ms | 39 | 35 | 2 | 2 | 0 | 0 |
| cpu_seconds_total | 39 | 29 | 6 | 4 | 0 | 0 |
| working_set_peak_bytes_total | 39 | 5 | 5 | 29 | 0 | 0 |
| connect_mean_ms | 39 | 39 | 0 | 0 | 0 | 0 |

### Block 2, je Test, latency_mean_ms

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (ms) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.01 | 45 | 45 | 0.010 | ohne Befund |
| 1 | medium | 90 | 89 | 0 | 0.21 | 0.11 | 0.11 | 0.00 | 45 | 45 | -0.031 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | 0.02 | 0.02 | 0.00 | 45 | 45 | 0.007 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | 0.13 | 0.02 | 0.09 | 45 | 45 | -0.038 | ohne Befund |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.08 | 0.06 | 0.02 | 45 | 45 | 0.007 | ohne Befund |
| 2 | stress | 90 | 89 | 0 | 0.21 | -0.05 | -0.10 | 0.03 | 45 | 45 | 0.049 | ohne Befund |
| 3 | baseline | 90 | 89 | 0 | 0.21 | -0.00 | -0.10 | 0.09 | 45 | 45 | -0.070 | ohne Befund |
| 3 | medium | 90 | 89 | 0 | 0.21 | 0.17 | 0.17 | 0.00 | 45 | 45 | -0.040 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.02 | 0.02 | 0.01 | 45 | 45 | 0.039 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | -0.01 | -0.01 | 0.01 | 45 | 45 | -0.007 | ohne Befund |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.10 | 0.09 | 0.01 | 45 | 45 | -0.024 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.10 | 0.07 | 0.03 | 45 | 45 | 0.340 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | -0.10 | -0.12 | 0.02 | 45 | 45 | 0.015 | ohne Befund |
| 5 | medium | 90 | 89 | 0 | 0.21 | -0.10 | -0.15 | 0.04 | 45 | 45 | 0.029 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | -0.17 | -0.17 | 0.00 | 45 | 45 | 0.014 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | 0.06 | 0.05 | 0.02 | 45 | 45 | -0.030 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.00 | 45 | 45 | 0.034 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | -0.12 | -0.17 | 0.04 | 45 | 45 | -0.090 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | -0.01 | -0.04 | 0.03 | 45 | 45 | -0.040 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | -0.09 | -0.09 | 0.00 | 45 | 45 | 0.016 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | 0.02 | -0.00 | 0.03 | 45 | 45 | -0.013 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.09 | -0.09 | 0.00 | 45 | 45 | -0.000 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.10 | 0.09 | 0.00 | 45 | 45 | -0.003 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | 0.13 | 0.13 | 0.00 | 45 | 45 | -0.176 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.52 | 0.24 | 0.38 | 45 | 45 | 0.128 | Reststruktur |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.25 | 0.20 | 0.07 | 45 | 45 | 0.063 | nur linearer Trend |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.09 | 0.03 | 0.05 | 45 | 45 | -0.021 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.15 | 0.15 | 0.00 | 45 | 45 | 0.007 | ohne Befund |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.09 | 0.07 | 0.03 | 45 | 45 | 0.056 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | 0.09 | 0.09 | 0.01 | 45 | 45 | -0.172 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.24 | 0.17 | 0.09 | 45 | 45 | -0.142 | nur linearer Trend |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.31 | 0.31 | 0.01 | 45 | 45 | 0.065 | Reststruktur |
| 11 | stress | 90 | 89 | 0 | 0.21 | 0.12 | 0.12 | 0.01 | 45 | 45 | -0.027 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.07 | 0.07 | 0.00 | 45 | 45 | 0.010 | ohne Befund |
| 12 | medium | 90 | 89 | 0 | 0.21 | -0.02 | -0.02 | 0.00 | 45 | 45 | 0.001 | ohne Befund |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.13 | 0.13 | 0.00 | 45 | 45 | 0.095 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.007 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.025 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | 0.14 | 0.13 | 0.01 | 45 | 45 | 0.083 | ohne Befund |

### Block 2, je Test, cpu_seconds_total

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (s) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | 0.28 | 0.03 | 0.26 | 45 | 45 | -0.004 | nur linearer Trend |
| 1 | medium | 90 | 89 | 0 | 0.21 | -0.00 | -0.02 | 0.02 | 45 | 45 | -0.001 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | -0.03 | -0.06 | 0.02 | 45 | 45 | -0.030 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | 0.56 | 0.32 | 0.36 | 45 | 45 | -0.008 | Reststruktur |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.33 | 0.30 | 0.03 | 45 | 45 | -0.010 | Reststruktur |
| 2 | stress | 90 | 89 | 0 | 0.21 | -0.04 | -0.06 | 0.01 | 45 | 45 | -0.008 | ohne Befund |
| 3 | baseline | 90 | 89 | 0 | 0.21 | -0.04 | -0.03 | 0.00 | 45 | 45 | -0.000 | ohne Befund |
| 3 | medium | 90 | 89 | 0 | 0.21 | -0.03 | -0.04 | 0.01 | 45 | 45 | 0.002 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.02 | 0.02 | 0.00 | 45 | 45 | -0.026 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | 0.41 | 0.20 | 0.28 | 45 | 45 | -0.007 | nur linearer Trend |
| 4 | medium | 90 | 89 | 0 | 0.21 | -0.04 | -0.08 | 0.04 | 45 | 45 | -0.008 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.16 | 0.16 | 0.00 | 45 | 45 | -0.031 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | 0.25 | 0.03 | 0.23 | 45 | 45 | 0.004 | nur linearer Trend |
| 5 | medium | 90 | 89 | 0 | 0.21 | -0.05 | -0.07 | 0.01 | 45 | 45 | -0.004 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | -0.14 | -0.15 | 0.00 | 45 | 45 | 0.032 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | -0.00 | -0.04 | 0.03 | 45 | 45 | 0.002 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | 0.04 | 0.04 | 0.00 | 45 | 45 | -0.003 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | -0.11 | -0.18 | 0.05 | 45 | 45 | -0.009 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | 0.11 | 0.11 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | -0.08 | -0.08 | 0.00 | 45 | 45 | 0.001 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | -0.02 | -0.03 | 0.00 | 45 | 45 | 0.014 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.08 | -0.08 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.08 | 0.06 | 0.01 | 45 | 45 | 0.000 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.012 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.37 | 0.03 | 0.37 | 45 | 45 | 0.012 | nur linearer Trend |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.22 | 0.05 | 0.21 | 45 | 45 | 0.011 | nur linearer Trend |
| 9 | stress | 90 | 89 | 0 | 0.21 | -0.02 | -0.03 | 0.01 | 45 | 45 | 0.026 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | -0.09 | -0.09 | 0.00 | 45 | 45 | 0.001 | ohne Befund |
| 10 | medium | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | -0.08 | -0.08 | 0.00 | 45 | 45 | 0.008 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.60 | 0.25 | 0.49 | 45 | 45 | -0.023 | Reststruktur |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.47 | 0.22 | 0.35 | 45 | 45 | -0.022 | Reststruktur |
| 11 | stress | 90 | 89 | 0 | 0.21 | 0.18 | 0.12 | 0.08 | 45 | 45 | -0.071 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.28 | 0.09 | 0.24 | 45 | 45 | 0.003 | nur linearer Trend |
| 12 | medium | 90 | 89 | 0 | 0.21 | 0.05 | 0.05 | 0.00 | 45 | 45 | 0.002 | ohne Befund |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.13 | 0.13 | 0.00 | 45 | 45 | 0.026 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | 0.06 | 0.06 | 0.01 | 45 | 45 | -0.001 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | 0.12 | 0.12 | 0.00 | 45 | 45 | -0.001 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | -0.03 | -0.05 | 0.01 | 45 | 45 | -0.003 | ohne Befund |

### Block 2, je Test, working_set_peak_bytes_total

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (MiB) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | 0.93 | 0.92 | 0.32 | 45 | 45 | -1.6 | Reststruktur |
| 1 | medium | 90 | 89 | 0 | 0.21 | 0.89 | 0.89 | 0.00 | 45 | 45 | -1.1 | Reststruktur |
| 1 | stress | 90 | 89 | 0 | 0.21 | 0.19 | 0.11 | 0.09 | 45 | 45 | -0.6 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | 0.68 | -0.24 | 0.77 | 45 | 45 | 1.8 | nur linearer Trend |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.84 | 0.60 | 0.68 | 45 | 45 | 2.1 | Reststruktur |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.39 | 0.35 | 0.06 | 45 | 45 | -0.0 | Reststruktur |
| 3 | baseline | 90 | 89 | 0 | 0.21 | 0.90 | 0.91 | 0.38 | 45 | 45 | -0.9 | Reststruktur |
| 3 | medium | 90 | 89 | 0 | 0.21 | 0.96 | 0.01 | 0.99 | 45 | 45 | -8.1 | nur linearer Trend |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.96 | 0.26 | 0.99 | 45 | 45 | -10.7 | Reststruktur |
| 4 | baseline | 90 | 89 | 0 | 0.21 | 0.87 | -0.08 | 0.91 | 45 | 45 | 1.7 | nur linearer Trend |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.92 | 0.86 | 0.70 | 45 | 45 | 1.8 | Reststruktur |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.37 | 0.34 | 0.04 | 45 | 45 | -0.3 | Reststruktur |
| 5 | baseline | 90 | 89 | 0 | 0.21 | 0.93 | -0.06 | 0.97 | 45 | 45 | -3.2 | nur linearer Trend |
| 5 | medium | 90 | 89 | 0 | 0.21 | 0.76 | 0.40 | 0.60 | 45 | 45 | 1.3 | Reststruktur |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.38 | 0.30 | 0.12 | 45 | 45 | -1.0 | Reststruktur |
| 6 | baseline | 90 | 89 | 0 | 0.21 | 0.88 | 0.42 | 0.81 | 45 | 45 | -1.7 | Reststruktur |
| 6 | medium | 90 | 89 | 0 | 0.21 | 0.27 | 0.27 | 0.00 | 45 | 45 | -0.2 | Reststruktur |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.27 | 0.27 | 0.00 | 45 | 45 | -0.1 | Reststruktur |
| 7 | baseline | 90 | 89 | 0 | 0.21 | 0.96 | 0.83 | 0.98 | 45 | 45 | -7.2 | Reststruktur |
| 7 | medium | 90 | 89 | 0 | 0.21 | 0.96 | 0.93 | 0.99 | 45 | 45 | -8.4 | Reststruktur |
| 7 | stress | 90 | 89 | 0 | 0.21 | 0.97 | 0.34 | 0.99 | 45 | 45 | -8.8 | Reststruktur |
| 8 | baseline | 90 | 89 | 0 | 0.21 | 0.07 | 0.05 | 0.02 | 45 | 45 | 0.1 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.12 | 0.10 | 0.02 | 45 | 45 | 0.1 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | 0.06 | 0.06 | 0.00 | 45 | 45 | -0.1 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | 0.57 | 0.52 | 0.07 | 45 | 45 | 0.9 | Reststruktur |
| 9 | medium | 90 | 89 | 0 | 0.21 | 0.75 | 0.56 | 0.34 | 45 | 45 | 1.9 | Reststruktur |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.27 | 0.19 | 0.08 | 45 | 45 | 0.7 | nur linearer Trend |
| 10 | baseline | 90 | 89 | 0 | 0.21 | 0.71 | 0.68 | 0.10 | 45 | 45 | -0.3 | Reststruktur |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.73 | 0.50 | 0.53 | 45 | 45 | -1.0 | Reststruktur |
| 10 | stress | 90 | 89 | 0 | 0.21 | 0.89 | 0.40 | 0.88 | 45 | 45 | -4.5 | Reststruktur |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.97 | 0.76 | 0.93 | 45 | 45 | -11.0 | Reststruktur |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.97 | 0.82 | 0.90 | 45 | 45 | -9.6 | Reststruktur |
| 11 | stress | 90 | 89 | 0 | 0.21 | 0.96 | 0.62 | 0.96 | 45 | 45 | -9.2 | Reststruktur |
| 12 | baseline | 90 | 89 | 0 | 0.21 | 0.71 | 0.35 | 0.55 | 45 | 45 | -1.0 | Reststruktur |
| 12 | medium | 90 | 89 | 0 | 0.21 | 0.61 | 0.60 | 0.02 | 45 | 45 | 0.1 | Reststruktur |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.14 | 0.13 | 0.01 | 45 | 45 | -0.4 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | 0.96 | 0.92 | 0.79 | 45 | 45 | 3.9 | Reststruktur |
| 13 | medium | 90 | 89 | 0 | 0.21 | 0.89 | 0.74 | 0.80 | 45 | 45 | 2.4 | Reststruktur |
| 13 | stress | 90 | 89 | 0 | 0.21 | 0.68 | 0.54 | 0.40 | 45 | 45 | 0.5 | Reststruktur |

### Block 2, je Test, connect_mean_ms

| Nr. | Laststufe | gültige Paare | Nachbarpaare | fehlende Läufe | Grenze | Autokorrelation roh | trendbereinigt | Trendanteil | Beobachtungen 1. Hälfte | Beobachtungen 2. Hälfte | Änderung des Medians (ms) | Einordnung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | baseline | 90 | 89 | 0 | 0.21 | -0.10 | -0.10 | 0.00 | 45 | 45 | -0.100 | ohne Befund |
| 1 | medium | 90 | 89 | 0 | 0.21 | -0.11 | -0.11 | 0.00 | 45 | 45 | -0.040 | ohne Befund |
| 1 | stress | 90 | 89 | 0 | 0.21 | 0.16 | 0.07 | 0.10 | 45 | 45 | -0.028 | ohne Befund |
| 2 | baseline | 90 | 89 | 0 | 0.21 | -0.09 | -0.11 | 0.02 | 45 | 45 | -0.100 | ohne Befund |
| 2 | medium | 90 | 89 | 0 | 0.21 | 0.03 | 0.02 | 0.01 | 45 | 45 | -0.040 | ohne Befund |
| 2 | stress | 90 | 89 | 0 | 0.21 | 0.14 | 0.10 | 0.06 | 45 | 45 | -0.016 | ohne Befund |
| 3 | baseline | 90 | 89 | 0 | 0.21 | -0.00 | -0.03 | 0.03 | 45 | 45 | 0.000 | ohne Befund |
| 3 | medium | 90 | 89 | 0 | 0.21 | -0.07 | -0.08 | 0.02 | 45 | 45 | -0.080 | ohne Befund |
| 3 | stress | 90 | 89 | 0 | 0.21 | 0.01 | -0.01 | 0.02 | 45 | 45 | -0.018 | ohne Befund |
| 4 | baseline | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.01 | 45 | 45 | -0.100 | ohne Befund |
| 4 | medium | 90 | 89 | 0 | 0.21 | 0.02 | 0.01 | 0.01 | 45 | 45 | -0.040 | ohne Befund |
| 4 | stress | 90 | 89 | 0 | 0.21 | 0.09 | 0.06 | 0.04 | 45 | 45 | -0.016 | ohne Befund |
| 5 | baseline | 90 | 89 | 0 | 0.21 | -0.21 | -0.22 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 5 | medium | 90 | 89 | 0 | 0.21 | -0.19 | -0.21 | 0.02 | 45 | 45 | -0.040 | ohne Befund |
| 5 | stress | 90 | 89 | 0 | 0.21 | 0.04 | 0.04 | 0.00 | 45 | 45 | -0.004 | ohne Befund |
| 6 | baseline | 90 | 89 | 0 | 0.21 | 0.16 | 0.14 | 0.02 | 45 | 45 | -0.000 | ohne Befund |
| 6 | medium | 90 | 89 | 0 | 0.21 | 0.10 | 0.10 | 0.00 | 45 | 45 | 0.020 | ohne Befund |
| 6 | stress | 90 | 89 | 0 | 0.21 | 0.10 | 0.03 | 0.08 | 45 | 45 | -0.042 | ohne Befund |
| 7 | baseline | 90 | 89 | 0 | 0.21 | 0.01 | -0.00 | 0.01 | 45 | 45 | -0.100 | ohne Befund |
| 7 | medium | 90 | 89 | 0 | 0.21 | 0.13 | 0.12 | 0.01 | 45 | 45 | 0.060 | ohne Befund |
| 7 | stress | 90 | 89 | 0 | 0.21 | -0.01 | -0.03 | 0.02 | 45 | 45 | 0.050 | ohne Befund |
| 8 | baseline | 90 | 89 | 0 | 0.21 | -0.11 | -0.14 | 0.02 | 45 | 45 | -0.100 | ohne Befund |
| 8 | medium | 90 | 89 | 0 | 0.21 | 0.00 | -0.04 | 0.05 | 45 | 45 | 0.060 | ohne Befund |
| 8 | stress | 90 | 89 | 0 | 0.21 | -0.02 | -0.02 | 0.00 | 45 | 45 | 0.002 | ohne Befund |
| 9 | baseline | 90 | 89 | 0 | 0.21 | -0.07 | -0.08 | 0.01 | 45 | 45 | 0.000 | ohne Befund |
| 9 | medium | 90 | 89 | 0 | 0.21 | -0.04 | -0.04 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 9 | stress | 90 | 89 | 0 | 0.21 | 0.07 | 0.01 | 0.08 | 45 | 45 | 0.010 | ohne Befund |
| 10 | baseline | 90 | 89 | 0 | 0.21 | -0.07 | -0.08 | 0.01 | 45 | 45 | 0.000 | ohne Befund |
| 10 | medium | 90 | 89 | 0 | 0.21 | 0.02 | -0.03 | 0.05 | 45 | 45 | 0.040 | ohne Befund |
| 10 | stress | 90 | 89 | 0 | 0.21 | -0.06 | -0.06 | 0.00 | 45 | 45 | -0.002 | ohne Befund |
| 11 | baseline | 90 | 89 | 0 | 0.21 | 0.07 | 0.07 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 11 | medium | 90 | 89 | 0 | 0.21 | 0.00 | 0.00 | 0.00 | 45 | 45 | 0.040 | ohne Befund |
| 11 | stress | 90 | 89 | 0 | 0.21 | -0.01 | -0.19 | 0.17 | 45 | 45 | -0.068 | ohne Befund |
| 12 | baseline | 90 | 89 | 0 | 0.21 | -0.14 | -0.15 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 12 | medium | 90 | 89 | 0 | 0.21 | -0.00 | -0.00 | 0.00 | 45 | 45 | 0.040 | ohne Befund |
| 12 | stress | 90 | 89 | 0 | 0.21 | 0.03 | 0.03 | 0.00 | 45 | 45 | -0.020 | ohne Befund |
| 13 | baseline | 90 | 89 | 0 | 0.21 | -0.19 | -0.21 | 0.01 | 45 | 45 | 0.000 | ohne Befund |
| 13 | medium | 90 | 89 | 0 | 0.21 | -0.11 | -0.12 | 0.00 | 45 | 45 | 0.000 | ohne Befund |
| 13 | stress | 90 | 89 | 0 | 0.21 | -0.17 | -0.19 | 0.02 | 45 | 45 | -0.006 | ohne Befund |

### Block 1, Prozesslaufzeiten

Von 39 Kampagnen liefen 8 mit mindestens einem Prozess weiter, der schon in einer früheren Kampagne dieses Blocks lief. Dienste mit mehr als einem Start innerhalb einer Kampagne: 0.

### Block 2, Prozesslaufzeiten

Von 39 Kampagnen liefen 9 mit mindestens einem Prozess weiter, der schon in einer früheren Kampagne dieses Blocks lief. Dienste mit mehr als einem Start innerhalb einer Kampagne: 0.

### Vergleich der Blöcke (beschreibend)

Differenz der Median-Differenzen von Block 2 und Block 1. Der Bezug ist die Summe der Spannweiten beider Zellen über die Kampagnen von Block 1. Daraus folgt keine Entscheidung, die Replikationsregel bleibt unverändert.

#### latency_mean_ms

| Nr. | Laststufe | Block 1 (ms) | Block 2 (ms) | Differenz (ms) | Differenz in % von Block 1 | Spannweite A (ms) | Spannweite B (ms) | Betrag der Differenz zur Summe der Spannweiten |
|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.003 | 0.010 | 0.013 | 400.0 | 0.083 | 0.017 | 0.13 |
| 1 | medium | 0.044 | 0.052 | 0.008 | 18.9 | 0.036 | 0.030 | 0.13 |
| 1 | stress | 1.074 | 1.701 | 0.627 | 58.3 | 0.499 | 0.115 | 1.02 |
| 2 | baseline | -0.028 | 0.002 | 0.030 | 105.9 | 0.074 | 0.063 | 0.22 |
| 2 | medium | -0.108 | -0.115 | -0.007 | -6.8 | 0.038 | 0.363 | 0.02 |
| 2 | stress | 1.215 | 1.148 | -0.067 | -5.5 | 0.169 | 0.214 | 0.17 |
| 3 | baseline | 0.021 | 0.012 | -0.008 | -40.0 | 0.061 | 0.027 | 0.10 |
| 3 | medium | 0.027 | 0.003 | -0.024 | -90.0 | 0.098 | 0.160 | 0.09 |
| 3 | stress | 1.352 | 1.575 | 0.224 | 16.5 | 0.678 | 0.368 | 0.21 |
| 4 | baseline | -2.060 | -2.097 | -0.037 | -1.8 | 0.035 | 0.030 | 0.56 |
| 4 | medium | -2.184 | -2.226 | -0.042 | -1.9 | 0.065 | 0.300 | 0.12 |
| 4 | stress | -2.281 | -2.667 | -0.385 | -16.9 | 0.386 | 0.052 | 0.88 |
| 5 | baseline | -0.002 | 0.017 | 0.019 | 766.7 | 0.083 | 0.061 | 0.13 |
| 5 | medium | 0.002 | -0.011 | -0.013 | -700.0 | 0.036 | 0.098 | 0.10 |
| 5 | stress | -0.550 | 1.082 | 1.633 | 296.7 | 0.499 | 0.678 | 1.39 |
| 6 | baseline | -0.007 | -0.004 | 0.002 | 37.5 | 0.074 | 0.035 | 0.02 |
| 6 | medium | 0.004 | 0.024 | 0.020 | 513.0 | 0.038 | 0.065 | 0.19 |
| 6 | stress | -0.032 | -0.545 | -0.513 | -1609.3 | 0.169 | 0.386 | 0.92 |
| 7 | baseline | 0.009 | -0.001 | -0.010 | -109.1 | 0.017 | 0.027 | 0.23 |
| 7 | medium | 0.025 | 0.019 | -0.006 | -23.8 | 0.030 | 0.160 | 0.03 |
| 7 | stress | 0.090 | -0.044 | -0.134 | -149.1 | 0.115 | 0.368 | 0.28 |
| 8 | baseline | -2.035 | -1.995 | 0.040 | 2.0 | 0.063 | 0.030 | 0.43 |
| 8 | medium | -2.151 | -2.123 | 0.028 | 1.3 | 0.363 | 0.300 | 0.04 |
| 8 | stress | -3.786 | -4.022 | -0.236 | -6.2 | 0.214 | 0.052 | 0.89 |
| 9 | baseline | -0.897 | -0.977 | -0.081 | -9.0 | 0.061 | 0.009 | 1.15 |
| 9 | medium | -1.094 | -1.027 | 0.067 | 6.1 | 0.098 | 0.079 | 0.38 |
| 9 | stress | -0.259 | -1.301 | -1.042 | -401.5 | 0.678 | 0.180 | 1.21 |
| 10 | baseline | -1.607 | -1.593 | 0.013 | 0.8 | 0.027 | 0.034 | 0.22 |
| 10 | medium | -1.475 | -1.510 | -0.035 | -2.4 | 0.160 | 0.030 | 0.19 |
| 10 | stress | -1.386 | -1.585 | -0.199 | -14.4 | 0.368 | 0.063 | 0.46 |
| 11 | baseline | -0.643 | -0.626 | 0.018 | 2.7 | 0.009 | 0.034 | 0.40 |
| 11 | medium | -0.411 | -0.402 | 0.009 | 2.2 | 0.079 | 0.030 | 0.08 |
| 11 | stress | 1.118 | 1.262 | 0.144 | 12.9 | 0.180 | 0.063 | 0.59 |
| 12 | baseline | 0.012 | 0.017 | 0.005 | 42.9 | 0.083 | 0.074 | 0.03 |
| 12 | medium | 0.026 | 0.052 | 0.026 | 101.3 | 0.036 | 0.038 | 0.35 |
| 12 | stress | 0.342 | 1.124 | 0.783 | 229.0 | 0.499 | 0.169 | 1.17 |
| 13 | baseline | 0.002 | -0.001 | -0.003 | -133.3 | 0.017 | 0.063 | 0.04 |
| 13 | medium | -0.073 | -0.043 | 0.030 | 40.7 | 0.030 | 0.363 | 0.08 |
| 13 | stress | 0.266 | -0.038 | -0.304 | -114.3 | 0.115 | 0.214 | 0.92 |

#### cpu_seconds_total

| Nr. | Laststufe | Block 1 (s) | Block 2 (s) | Differenz (s) | Differenz in % von Block 1 | Spannweite A (s) | Spannweite B (s) | Betrag der Differenz zur Summe der Spannweiten |
|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.027 | -0.027 | -0.000 | -1.0 | 0.004 | 0.005 | 0.03 |
| 1 | medium | -0.155 | -0.145 | 0.010 | 6.4 | 0.012 | 0.003 | 0.67 |
| 1 | stress | -1.585 | -1.514 | 0.071 | 4.5 | 0.065 | 0.018 | 0.85 |
| 2 | baseline | 0.016 | 0.017 | 0.000 | 2.8 | 0.003 | 0.009 | 0.04 |
| 2 | medium | 0.068 | 0.066 | -0.002 | -3.0 | 0.017 | 0.013 | 0.07 |
| 2 | stress | 0.431 | 0.389 | -0.042 | -9.8 | 0.022 | 0.018 | 1.05 |
| 3 | baseline | -0.084 | -0.090 | -0.006 | -7.5 | 0.008 | 0.006 | 0.44 |
| 3 | medium | -0.403 | -0.409 | -0.006 | -1.5 | 0.016 | 0.005 | 0.30 |
| 3 | stress | -4.003 | -4.108 | -0.105 | -2.6 | 0.075 | 0.008 | 1.27 |
| 4 | baseline | -0.140 | -0.137 | 0.003 | 2.0 | 0.013 | 0.004 | 0.16 |
| 4 | medium | -0.115 | -0.124 | -0.009 | -7.8 | 0.023 | 0.004 | 0.33 |
| 4 | stress | -0.301 | -0.328 | -0.026 | -8.8 | 0.050 | 0.016 | 0.40 |
| 5 | baseline | -0.006 | -0.005 | 0.001 | 21.6 | 0.004 | 0.008 | 0.10 |
| 5 | medium | 0.004 | -0.004 | -0.008 | -202.0 | 0.012 | 0.016 | 0.29 |
| 5 | stress | -0.062 | 0.108 | 0.170 | 275.9 | 0.065 | 0.075 | 1.21 |
| 6 | baseline | 0.002 | -0.003 | -0.005 | -280.9 | 0.003 | 0.013 | 0.34 |
| 6 | medium | 0.001 | 0.010 | 0.008 | 635.5 | 0.017 | 0.023 | 0.21 |
| 6 | stress | -0.006 | -0.091 | -0.086 | -1522.2 | 0.022 | 0.050 | 1.18 |
| 7 | baseline | -0.058 | -0.059 | -0.001 | -1.7 | 0.005 | 0.006 | 0.08 |
| 7 | medium | -0.258 | -0.265 | -0.007 | -2.8 | 0.003 | 0.005 | 1.01 |
| 7 | stress | -2.481 | -2.527 | -0.046 | -1.9 | 0.018 | 0.008 | 1.77 |
| 8 | baseline | -0.155 | -0.156 | -0.001 | -0.7 | 0.009 | 0.004 | 0.07 |
| 8 | medium | -0.190 | -0.195 | -0.005 | -2.7 | 0.013 | 0.004 | 0.31 |
| 8 | stress | -0.760 | -0.741 | 0.019 | 2.5 | 0.018 | 0.016 | 0.57 |
| 9 | baseline | -0.149 | -0.165 | -0.016 | -10.8 | 0.008 | 0.001 | 1.73 |
| 9 | medium | -0.198 | -0.191 | 0.007 | 3.4 | 0.016 | 0.002 | 0.37 |
| 9 | stress | -0.108 | -0.221 | -0.113 | -105.2 | 0.075 | 0.007 | 1.37 |
| 10 | baseline | -0.184 | -0.186 | -0.002 | -0.9 | 0.006 | 0.001 | 0.22 |
| 10 | medium | -0.201 | -0.204 | -0.003 | -1.7 | 0.005 | 0.000 | 0.70 |
| 10 | stress | -0.287 | -0.290 | -0.003 | -1.0 | 0.008 | 0.010 | 0.17 |
| 11 | baseline | -0.114 | -0.102 | 0.012 | 10.3 | 0.001 | 0.001 | 4.28 |
| 11 | medium | -0.397 | -0.414 | -0.017 | -4.2 | 0.002 | 0.000 | 7.54 |
| 11 | stress | -4.091 | -4.102 | -0.011 | -0.3 | 0.007 | 0.010 | 0.63 |
| 12 | baseline | 0.002 | -0.005 | -0.007 | -339.1 | 0.004 | 0.003 | 1.02 |
| 12 | medium | 0.014 | -0.002 | -0.016 | -114.7 | 0.012 | 0.017 | 0.57 |
| 12 | stress | 0.023 | 0.142 | 0.119 | 518.1 | 0.065 | 0.022 | 1.37 |
| 13 | baseline | 0.042 | 0.042 | -0.000 | -0.7 | 0.005 | 0.009 | 0.02 |
| 13 | medium | 0.214 | 0.210 | -0.004 | -1.8 | 0.003 | 0.013 | 0.25 |
| 13 | stress | 1.988 | 1.974 | -0.014 | -0.7 | 0.018 | 0.018 | 0.38 |

#### working_set_peak_bytes_total

| Nr. | Laststufe | Block 1 (MiB) | Block 2 (MiB) | Differenz (MiB) | Differenz in % von Block 1 | Spannweite A (MiB) | Spannweite B (MiB) | Betrag der Differenz zur Summe der Spannweiten |
|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -337.4 | -335.8 | 1.6 | 0.5 | 10.8 | 3.2 | 0.11 |
| 1 | medium | -348.9 | -337.6 | 11.4 | 3.3 | 18.6 | 18.9 | 0.30 |
| 1 | stress | -335.5 | -334.3 | 1.2 | 0.4 | 2.8 | 13.8 | 0.07 |
| 2 | baseline | 8.4 | 8.1 | -0.3 | -3.4 | 12.9 | 11.7 | 0.01 |
| 2 | medium | 13.6 | 13.6 | 0.0 | 0.2 | 14.3 | 3.3 | 0.00 |
| 2 | stress | 15.6 | 15.6 | 0.0 | 0.2 | 4.1 | 5.9 | 0.00 |
| 3 | baseline | -1037.6 | -1070.6 | -33.0 | -3.2 | 3.2 | 15.5 | 1.77 |
| 3 | medium | -1035.5 | -1085.2 | -49.7 | -4.8 | 0.2 | 26.2 | 1.88 |
| 3 | stress | -1027.9 | -1027.8 | 0.1 | 0.0 | 0.3 | 51.1 | 0.00 |
| 4 | baseline | -45.1 | -44.9 | 0.2 | 0.5 | 0.2 | 0.8 | 0.22 |
| 4 | medium | -40.9 | -39.5 | 1.4 | 3.4 | 0.5 | 3.3 | 0.36 |
| 4 | stress | -40.0 | -38.8 | 1.2 | 3.0 | 2.7 | 0.7 | 0.35 |
| 5 | baseline | 8.3 | 3.4 | -4.9 | -59.6 | 10.8 | 3.2 | 0.35 |
| 5 | medium | -0.6 | -1.6 | -1.0 | -162.7 | 18.6 | 0.2 | 0.05 |
| 5 | stress | -3.9 | 3.9 | 7.8 | 199.6 | 2.8 | 0.3 | 2.49 |
| 6 | baseline | -1.2 | 4.3 | 5.5 | 455.0 | 12.9 | 0.2 | 0.42 |
| 6 | medium | -0.9 | -1.2 | -0.3 | -40.0 | 14.3 | 0.5 | 0.02 |
| 6 | stress | -1.6 | -1.4 | 0.2 | 12.6 | 4.1 | 2.7 | 0.03 |
| 7 | baseline | -713.7 | -699.6 | 14.1 | 2.0 | 3.2 | 15.5 | 0.76 |
| 7 | medium | -712.2 | -696.7 | 15.6 | 2.2 | 18.9 | 26.2 | 0.34 |
| 7 | stress | -752.1 | -723.6 | 28.5 | 3.8 | 13.8 | 51.1 | 0.44 |
| 8 | baseline | -55.8 | -52.8 | 3.0 | 5.4 | 11.7 | 0.8 | 0.24 |
| 8 | medium | -54.1 | -53.8 | 0.2 | 0.4 | 3.3 | 3.3 | 0.03 |
| 8 | stress | -59.3 | -56.0 | 3.3 | 5.5 | 5.9 | 0.7 | 0.49 |
| 9 | baseline | -43.1 | -39.4 | 3.7 | 8.7 | 3.2 | 0.5 | 1.00 |
| 9 | medium | -40.9 | -37.6 | 3.4 | 8.3 | 0.2 | 0.9 | 3.10 |
| 9 | stress | -38.9 | -37.8 | 1.1 | 2.9 | 0.3 | 0.2 | 2.26 |
| 10 | baseline | -33.2 | -19.9 | 13.3 | 40.2 | 15.5 | 1.6 | 0.78 |
| 10 | medium | -2.7 | -33.7 | -31.0 | -1136.1 | 26.2 | 13.4 | 0.78 |
| 10 | stress | -28.3 | -2.5 | 25.9 | 91.3 | 51.1 | 14.1 | 0.40 |
| 11 | baseline | -1020.3 | -1028.4 | -8.1 | -0.8 | 0.5 | 1.6 | 3.90 |
| 11 | medium | -1035.0 | -1027.4 | 7.6 | 0.7 | 0.9 | 13.4 | 0.53 |
| 11 | stress | -1036.3 | -1069.1 | -32.8 | -3.2 | 0.2 | 14.1 | 2.29 |
| 12 | baseline | 3.0 | 7.9 | 4.9 | 164.4 | 10.8 | 12.9 | 0.21 |
| 12 | medium | 2.1 | 3.3 | 1.2 | 56.5 | 18.6 | 14.3 | 0.04 |
| 12 | stress | 7.1 | 3.7 | -3.4 | -48.1 | 2.8 | 4.1 | 0.49 |
| 13 | baseline | 350.8 | 346.3 | -4.5 | -1.3 | 3.2 | 11.7 | 0.30 |
| 13 | medium | 350.3 | 348.3 | -2.0 | -0.6 | 18.9 | 3.3 | 0.09 |
| 13 | stress | 362.7 | 360.3 | -2.4 | -0.7 | 13.8 | 5.9 | 0.12 |

#### connect_mean_ms

| Nr. | Laststufe | Block 1 (ms) | Block 2 (ms) | Differenz (ms) | Differenz in % von Block 1 | Spannweite A (ms) | Spannweite B (ms) | Betrag der Differenz zur Summe der Spannweiten |
|---|---|---|---|---|---|---|---|---|
| 1 | baseline | -0.200 | -0.150 | 0.050 | 25.0 | 0.050 | 0.000 | 1.00 |
| 1 | medium | -0.260 | -0.260 | 0.000 | 0.0 | 0.020 | 0.040 | 0.00 |
| 1 | stress | -0.258 | -0.228 | 0.030 | 11.6 | 0.027 | 0.003 | 1.00 |
| 2 | baseline | -0.100 | -0.100 | 0.000 | 0.0 | 0.100 | 0.100 | 0.00 |
| 2 | medium | -0.120 | -0.080 | 0.040 | 33.3 | 0.010 | 0.020 | 1.33 |
| 2 | stress | -0.378 | -0.396 | -0.018 | -4.8 | 0.018 | 0.010 | 0.64 |
| 3 | baseline | -6.100 | -6.300 | -0.200 | -3.3 | 0.000 | 0.000 | – |
| 3 | medium | -5.780 | -5.750 | 0.030 | 0.5 | 0.100 | 0.000 | 0.30 |
| 3 | stress | -5.572 | -5.746 | -0.174 | -3.1 | 0.020 | 0.015 | 4.97 |
| 4 | baseline | -0.350 | -0.400 | -0.050 | -14.3 | 0.050 | 0.100 | 0.33 |
| 4 | medium | -0.360 | -0.420 | -0.060 | -16.7 | 0.040 | 0.000 | 1.50 |
| 4 | stress | -0.734 | -0.709 | 0.025 | 3.4 | 0.001 | 0.010 | 2.27 |
| 5 | baseline | -0.100 | -0.200 | -0.100 | -100.0 | 0.050 | 0.000 | 2.00 |
| 5 | medium | -0.020 | -0.040 | -0.020 | -100.0 | 0.020 | 0.100 | 0.17 |
| 5 | stress | -0.032 | -0.022 | 0.010 | 31.3 | 0.027 | 0.020 | 0.21 |
| 6 | baseline | 0.100 | -0.100 | -0.200 | -200.0 | 0.100 | 0.050 | 1.33 |
| 6 | medium | 0.040 | 0.000 | -0.040 | -100.0 | 0.010 | 0.040 | 0.80 |
| 6 | stress | 0.012 | -0.008 | -0.020 | -166.7 | 0.018 | 0.001 | 1.05 |
| 7 | baseline | -6.000 | -6.100 | -0.100 | -1.7 | 0.000 | 0.000 | – |
| 7 | medium | -5.460 | -5.660 | -0.200 | -3.7 | 0.040 | 0.000 | 5.00 |
| 7 | stress | -5.356 | -5.454 | -0.098 | -1.8 | 0.003 | 0.015 | 5.44 |
| 8 | baseline | -0.250 | -0.400 | -0.150 | -60.0 | 0.100 | 0.100 | 0.75 |
| 8 | medium | -0.300 | -0.320 | -0.020 | -6.7 | 0.020 | 0.000 | 1.00 |
| 8 | stress | -0.333 | -0.329 | 0.004 | 1.2 | 0.010 | 0.010 | 0.20 |
| 9 | baseline | -0.100 | -0.100 | -0.000 | -0.0 | 0.000 | 0.100 | 0.00 |
| 9 | medium | -0.040 | -0.040 | 0.000 | 0.0 | 0.100 | 0.000 | 0.00 |
| 9 | stress | -0.009 | -0.023 | -0.014 | -155.6 | 0.020 | 0.018 | 0.37 |
| 10 | baseline | -0.100 | 0.000 | 0.100 | 100.0 | 0.000 | 0.100 | 1.00 |
| 10 | medium | -0.070 | -0.100 | -0.030 | -42.9 | 0.000 | 0.070 | 0.43 |
| 10 | stress | -0.032 | 0.044 | 0.076 | 237.5 | 0.015 | 0.012 | 2.81 |
| 11 | baseline | -6.200 | -6.200 | 0.000 | 0.0 | 0.100 | 0.100 | 0.00 |
| 11 | medium | -5.720 | -5.820 | -0.100 | -1.7 | 0.000 | 0.070 | 1.43 |
| 11 | stress | -5.610 | -5.687 | -0.077 | -1.4 | 0.018 | 0.012 | 2.57 |
| 12 | baseline | 0.100 | -0.100 | -0.200 | -200.0 | 0.050 | 0.100 | 1.33 |
| 12 | medium | 0.060 | 0.080 | 0.020 | 33.3 | 0.020 | 0.010 | 0.67 |
| 12 | stress | 0.079 | 0.104 | 0.025 | 31.6 | 0.027 | 0.018 | 0.56 |
| 13 | baseline | 0.200 | 0.100 | -0.100 | -50.0 | 0.000 | 0.100 | 1.00 |
| 13 | medium | 0.180 | 0.180 | 0.000 | 0.0 | 0.040 | 0.020 | 0.00 |
| 13 | stress | -0.089 | -0.091 | -0.002 | -2.2 | 0.003 | 0.010 | 0.15 |

## Hypothesen (vorab festgelegt, DECISIONS.md 5.18)

| Nr. | Hypothese | Vergleiche | Messgröße | Laststufe | Bestätigt, wenn … |
|---|---|---|---|---|---|
| H1 | Für SSE benötigt PHP-FPM bei 500 Clients ein Vielfaches des Speichers von Node.js. | 1, 3 | working_set_peak_bytes_total | stress | Vergleiche 1 und 3 bei 500 Clients: Working Set (Variante und Redis) von PHP mindestens das Doppelte von Node.js, Unterschied signifikant. |
| H2 | Bei 10 Clients sind die Latenzunterschiede höchstens klein (|δ| < 0,33). | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 | latency_mean_ms | baseline | Alle 13 Vergleiche bei 10 Clients: |δ| < 0,33 bei der Latenz. Nicht bestätigt, sobald ein Vergleich |δ| ≥ 0,33 zusammen mit einem signifikanten Unterschied zeigt. |
| H3 | Von 10 zu 500 Clients wachsen die Latenzunterschiede zwischen PHP und Node.js; die Richtung ist offen. | 1, 2, 3, 4 | latency_mean_ms | baseline, stress | Vergleiche 1–4: Betrag der Median-Differenz der Latenz bei 500 Clients größer als bei 10 Clients und bei 500 Clients signifikant. Cliff's Delta wird hier nicht verwendet, weil es bei gleichbleibendem Unterschied schon bei 10 Clients nahe seinem Maximum liegt. |
| H4 | In der Skalierungsreihe erreicht PHP-FPM/SSE als erste Variante eine harte Grenze; Node.js und die PHP-WebSocket-Server werden allmählich langsamer. | – | served_ratio, latency_mean_ms | Skalierungsreihe | Die PHP-FPM-Varianten mit SSE (php-minimal-sse, php-laravel-sse und php-laravel-sse-queue) haben die niedrigsten Kapazitätsgrenzen aller Varianten, und ihr Anteil bedienter Clients fällt zwischen zwei aufeinanderfolgenden Stufen um mindestens 5 Prozentpunkte (harte Grenze). Die Node.js-Varianten und die PHP-WebSocket-Server zeigen bis zur selben Stufe keinen solchen Sprung. |
| H5 | Der Framework-Effekt ist bei der Event-Latenz klein, beim Verbindungsaufbau und beim Speicher aber bei Laravel deutlich größer als bei Express. | 5, 6, 7, 8 | latency_mean_ms, connect_mean_ms, working_set_peak_bytes_total | alle | Vergleiche 5–8: |δ| < 0,33 bei der Latenz auf allen Laststufen. Bei Verbindungsaufbau und Working Set ist die Median-Differenz Laravel gegen Minimalumsetzung größer als Express gegen Minimalumsetzung bei gleichem Transport und gleicher Laststufe, und der Laravel-Effekt ist signifikant. |
| H6 | php-laravel/WS hat durchgehend höhere Latenz als node-express/WS (zusätzlicher interner HTTP-Aufruf Listener → Reverb). | 4 | latency_mean_ms | alle | Vergleich 4: php-laravel-ws auf allen drei Laststufen mit signifikant höherer Latenz. |
| H7 | Die Queue erhöht die Latenz in beiden Stacks, bei Laravel stärker als bei BullMQ. | 9, 10 | latency_mean_ms | alle | Vergleiche 9 und 10: Die Variante mit Queue hat auf allen Laststufen eine signifikant höhere Latenz, und die Median-Differenz ist bei Laravel (Vergleich 10) größer als bei BullMQ (Vergleich 9). |
| H8 | Bei PHP/SSE trägt Redis einen wesentlichen Teil der Gesamt-CPU, bei allen anderen Zellen nur einen geringen. | 1, 3, 7 | cpu_seconds_redis / cpu_seconds_total | stress | Bei 500 Clients, Median des Redis-Anteils an der gesamten CPU-Zeit über alle gültigen Läufe der Variante in Block 1: mindestens 25 % für alle PHP-FPM-Varianten mit SSE (php-minimal-sse, php-laravel-sse und php-laravel-sse-queue, „wesentlich") und unter 10 % für alle übrigen Varianten („gering"). |
| H9 | Bei Node.js, wo beide Transporte dasselbe Laufzeitmodell nutzen, verursacht SSE weniger Overhead als WebSockets: weniger CPU-Zeit und ein kleineres Working Set bei gleicher Last (Erwartung aus dem Exposé). | 12 | cpu_seconds_total, working_set_peak_bytes_total | alle | Vergleich 12: SSE mit signifikant niedrigerer CPU-Zeit und kleinerem Working Set auf allen Laststufen. |
| H10 | Bei PHP bestimmt das Laufzeitmodell den Transportvergleich: PHP-FPM/SSE (ein Worker je Verbindung) benötigt bei 500 Clients ein Vielfaches des Speichers des Ratchet-WebSocket-Servers (eine Ereignisschleife). | 13 | working_set_peak_bytes_total | stress | Vergleich 13 bei 500 Clients: Working Set von SSE mindestens das Doppelte von WebSocket, Unterschied signifikant. |
| H11 | Bei hohen Event-Raten erreichen die WebSocket-Varianten eine höhere nachhaltige Rate als die SSE-Varianten mit derselben Sprache und derselben Framework-Wahl (Erwartung aus dem Exposé). | – | höchste nachhaltige Event-Rate | Sättigungstest | In allen vier Paaren aus SSE- und WebSocket-Variante gleicher Sprache und Framework-Wahl erreicht die WebSocket-Variante die höhere nachhaltige Rate. Unentschieden bei Gleichstand, etwa wenn beide die höchste Stufe erreichen. |

Allgemeine Entscheidungsregeln:

- G1: Eine gerichtete Aussage gilt als gezeigt, wenn der Test nach Holm signifikant ist und die Median-Differenz in die vorhergesagte Richtung zeigt.
- G2: Eine Aussage über keinen oder höchstens einen kleinen Unterschied wird über das Effektmaß geprüft (|δ| < 0,33), nicht über fehlende Signifikanz.
- G3: „Vielfaches" bedeutet ein Verhältnis der Mediane von mindestens 2.
- G4: Betrifft eine Hypothese mehrere Vergleiche oder Laststufen, ist sie bestätigt, wenn die Bedingung in allen Fällen erfüllt ist, und nicht bestätigt, wenn mindestens ein Fall das Gegenteil zeigt. Sonst ist sie unentschieden, ebenso wenn ein benötigter Vergleich weniger als 20 verwertbare Paare hat oder fehlt.

## Bewertung der Hypothesen (G1 bis G4)

Jede Hypothese ist in Fälle zerlegt. Ein Fall ist erfüllt, zeigt das Gegenteil oder ist unklar (fehlt, weniger als 20 verwertbare Paare, nicht signifikant oder Gleichstand). Nach G4 ist eine Hypothese bestätigt, wenn alle Fälle erfüllt sind, nicht bestätigt, wenn mindestens ein Fall das Gegenteil zeigt, und sonst unentschieden. Was je Art von Fall als Gegenteil gilt, legt DECISIONS.md 5.18 fest.

| Nr. | Ergebnis | erfüllt | Gegenteil | unklar |
|---|---|---|---|---|
| H1 | bestätigt | 2 | 0 | 0 |
| H2 | nicht bestätigt | 8 | 5 | 0 |
| H3 | bestätigt | 4 | 0 | 0 |
| H4 | bestätigt | 11 | 0 | 0 |
| H5 | nicht bestätigt | 19 | 5 | 0 |
| H6 | bestätigt | 3 | 0 | 0 |
| H7 | bestätigt | 9 | 0 | 0 |
| H8 | nicht bestätigt | 7 | 3 | 0 |
| H9 | nicht bestätigt | 0 | 5 | 1 |
| H10 | bestätigt | 1 | 0 | 0 |
| H11 | nicht bestätigt | 0 | 3 | 1 |

### H1: bestätigt

Für SSE benötigt PHP-FPM bei 500 Clients ein Vielfaches des Speichers von Node.js.

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 1, Working Set bei 500 Clients | erfüllt | Verhältnis der Mediane 5.76, p (Holm) < 0.001 |
| Vergleich 3, Working Set bei 500 Clients | erfüllt | Verhältnis der Mediane 14.89, p (Holm) < 0.001 |

### H2: nicht bestätigt

Bei 10 Clients sind die Latenzunterschiede höchstens klein (|δ| < 0,33).

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 1, Latenz bei 10 Clients | erfüllt | δ 0.014, p (Holm) 1.000 |
| Vergleich 2, Latenz bei 10 Clients | erfüllt | δ -0.266, p (Holm) 0.050 |
| Vergleich 3, Latenz bei 10 Clients | erfüllt | δ 0.109, p (Holm) 1.000 |
| Vergleich 4, Latenz bei 10 Clients | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 5, Latenz bei 10 Clients | erfüllt | δ -0.078, p (Holm) 1.000 |
| Vergleich 6, Latenz bei 10 Clients | erfüllt | δ -0.065, p (Holm) 1.000 |
| Vergleich 7, Latenz bei 10 Clients | erfüllt | δ 0.088, p (Holm) 1.000 |
| Vergleich 8, Latenz bei 10 Clients | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 9, Latenz bei 10 Clients | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 10, Latenz bei 10 Clients | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 11, Latenz bei 10 Clients | gegenteil | δ -0.996, p (Holm) < 0.001 |
| Vergleich 12, Latenz bei 10 Clients | erfüllt | δ 0.167, p (Holm) 1.000 |
| Vergleich 13, Latenz bei 10 Clients | erfüllt | δ 0.015, p (Holm) 1.000 |

### H3: bestätigt

Von 10 zu 500 Clients wachsen die Latenzunterschiede zwischen PHP und Node.js; die Richtung ist offen.

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 1, Latenz | erfüllt | |Median-Diff| 0.003 bei 10 und 1.074 bei 500 Clients, p (Holm) < 0.001 |
| Vergleich 2, Latenz | erfüllt | |Median-Diff| 0.028 bei 10 und 1.215 bei 500 Clients, p (Holm) < 0.001 |
| Vergleich 3, Latenz | erfüllt | |Median-Diff| 0.021 bei 10 und 1.352 bei 500 Clients, p (Holm) < 0.001 |
| Vergleich 4, Latenz | erfüllt | |Median-Diff| 2.060 bei 10 und 2.281 bei 500 Clients, p (Holm) < 0.001 |

### H4: bestätigt

In der Skalierungsreihe erreicht PHP-FPM/SSE als erste Variante eine harte Grenze; Node.js und die PHP-WebSocket-Server werden allmählich langsamer.

| Fall | Ergebnis | Werte |
|---|---|---|
| niedrigste Kapazitätsgrenzen bei PHP-FPM/SSE | erfüllt | höchste Grenze PHP-FPM 750, niedrigste der übrigen nicht erreicht |
| harte Grenze php-minimal-sse | erfüllt | Abfall um mindestens 5 Prozentpunkte bei 750 Clients |
| harte Grenze php-laravel-sse | erfüllt | Abfall um mindestens 5 Prozentpunkte bei 750 Clients |
| harte Grenze php-laravel-sse-queue | erfüllt | Abfall um mindestens 5 Prozentpunkte bei 750 Clients |
| kein Sprung node-minimal-sse | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung node-minimal-ws | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung php-minimal-ws | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung node-express-sse | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung node-express-ws | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung php-laravel-ws | erfüllt | kein Abfall bis 750 Clients |
| kein Sprung node-express-sse-queue | erfüllt | kein Abfall bis 750 Clients |

### H5: nicht bestätigt

Der Framework-Effekt ist bei der Event-Latenz klein, beim Verbindungsaufbau und beim Speicher aber bei Laravel deutlich größer als bei Express.

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 5, Latenz, baseline | erfüllt | δ -0.078, p (Holm) 1.000 |
| Vergleich 5, Latenz, medium | erfüllt | δ 0.103, p (Holm) 1.000 |
| Vergleich 5, Latenz, stress | gegenteil | δ -0.739, p (Holm) < 0.001 |
| Vergleich 6, Latenz, baseline | erfüllt | δ -0.065, p (Holm) 1.000 |
| Vergleich 6, Latenz, medium | erfüllt | δ -0.056, p (Holm) 1.000 |
| Vergleich 6, Latenz, stress | erfüllt | δ -0.220, p (Holm) 0.843 |
| Vergleich 7, Latenz, baseline | erfüllt | δ 0.088, p (Holm) 1.000 |
| Vergleich 7, Latenz, medium | erfüllt | δ 0.143, p (Holm) 0.666 |
| Vergleich 7, Latenz, stress | gegenteil | δ 0.448, p (Holm) < 0.001 |
| Vergleich 8, Latenz, baseline | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 8, Latenz, medium | gegenteil | δ -1.000, p (Holm) < 0.001 |
| Vergleich 8, Latenz, stress | gegenteil | δ -1.000, p (Holm) < 0.001 |
| SSE, connect_mean_ms, baseline: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 6.000 gegenüber 0.100 |
| SSE, connect_mean_ms, medium: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 5.460 gegenüber 0.020 |
| SSE, connect_mean_ms, stress: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 5.356 gegenüber 0.032 |
| SSE, working_set_peak_bytes_total, baseline: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 748371968.000 gegenüber -8701952.000 |
| SSE, working_set_peak_bytes_total, medium: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 746844160.000 gegenüber 636928.000 |
| SSE, working_set_peak_bytes_total, stress: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 788602880.000 gegenüber 4077568.000 |
| WS, connect_mean_ms, baseline: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 0.250 gegenüber -0.100 |
| WS, connect_mean_ms, medium: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 0.300 gegenüber -0.040 |
| WS, connect_mean_ms, stress: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 0.333 gegenüber -0.012 |
| WS, working_set_peak_bytes_total, baseline: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 58552320.000 gegenüber 1259520.000 |
| WS, working_set_peak_bytes_total, medium: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 56696832.000 gegenüber 907264.000 |
| WS, working_set_peak_bytes_total, stress: Laravel-Effekt größer als Express-Effekt | erfüllt | Effekt 62152704.000 gegenüber 1656832.000 |

### H6: bestätigt

php-laravel/WS hat durchgehend höhere Latenz als node-express/WS (zusätzlicher interner HTTP-Aufruf Listener → Reverb).

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 4, Latenz, baseline | erfüllt | Median-Diff -2.060, p (Holm) < 0.001 |
| Vergleich 4, Latenz, medium | erfüllt | Median-Diff -2.184, p (Holm) < 0.001 |
| Vergleich 4, Latenz, stress | erfüllt | Median-Diff -2.281, p (Holm) < 0.001 |

### H7: bestätigt

Die Queue erhöht die Latenz in beiden Stacks, bei Laravel stärker als bei BullMQ.

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 9, Latenz, baseline | erfüllt | Median-Diff -0.897, p (Holm) < 0.001 |
| Vergleich 9, Latenz, medium | erfüllt | Median-Diff -1.094, p (Holm) < 0.001 |
| Vergleich 9, Latenz, stress | erfüllt | Median-Diff -0.259, p (Holm) < 0.001 |
| Vergleich 10, Latenz, baseline | erfüllt | Median-Diff -1.607, p (Holm) < 0.001 |
| Vergleich 10, Latenz, medium | erfüllt | Median-Diff -1.475, p (Holm) < 0.001 |
| Vergleich 10, Latenz, stress | erfüllt | Median-Diff -1.386, p (Holm) < 0.001 |
| baseline: Queue-Effekt Laravel größer als BullMQ | erfüllt | Effekt 1.607 gegenüber 0.897 |
| medium: Queue-Effekt Laravel größer als BullMQ | erfüllt | Effekt 1.475 gegenüber 1.094 |
| stress: Queue-Effekt Laravel größer als BullMQ | erfüllt | Effekt 1.386 gegenüber 0.259 |

### H8: nicht bestätigt

Bei PHP/SSE trägt Redis einen wesentlichen Teil der Gesamt-CPU, bei allen anderen Zellen nur einen geringen.

| Fall | Ergebnis | Werte |
|---|---|---|
| node-minimal-sse, unter 10 % | erfüllt | Median 5.8 % aus 270 Läufen |
| php-minimal-sse, mindestens 25 % | gegenteil | Median 24.0 % aus 270 Läufen |
| node-minimal-ws, unter 10 % | erfüllt | Median 5.9 % aus 270 Läufen |
| php-minimal-ws, unter 10 % | erfüllt | Median 8.0 % aus 270 Läufen |
| node-express-sse, unter 10 % | erfüllt | Median 5.6 % aus 270 Läufen |
| php-laravel-sse, mindestens 25 % | gegenteil | Median 14.1 % aus 270 Läufen |
| node-express-ws, unter 10 % | erfüllt | Median 5.9 % aus 180 Läufen |
| php-laravel-ws, unter 10 % | erfüllt | Median 4.9 % aus 180 Läufen |
| node-express-sse-queue, unter 10 % | erfüllt | Median 8.5 % aus 180 Läufen |
| php-laravel-sse-queue, mindestens 25 % | gegenteil | Median 14.5 % aus 180 Läufen |

### H9: nicht bestätigt

Bei Node.js, wo beide Transporte dasselbe Laufzeitmodell nutzen, verursacht SSE weniger Overhead als WebSockets: weniger CPU-Zeit und ein kleineres Working Set bei gleicher Last (Erwartung aus dem Exposé).

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 12, cpu_seconds_total, baseline | gegenteil | Median-Diff 0.002, p (Holm) 0.031 |
| Vergleich 12, cpu_seconds_total, medium | gegenteil | Median-Diff 0.014, p (Holm) < 0.001 |
| Vergleich 12, cpu_seconds_total, stress | unklar | Median-Diff 0.023, p (Holm) 1.000, nicht signifikant |
| Vergleich 12, working_set_peak_bytes_total, baseline | gegenteil | Median-Diff 3119104.000, p (Holm) < 0.001 |
| Vergleich 12, working_set_peak_bytes_total, medium | gegenteil | Median-Diff 2234368.000, p (Holm) < 0.001 |
| Vergleich 12, working_set_peak_bytes_total, stress | gegenteil | Median-Diff 7450624.000, p (Holm) < 0.001 |

### H10: bestätigt

Bei PHP bestimmt das Laufzeitmodell den Transportvergleich: PHP-FPM/SSE (ein Worker je Verbindung) benötigt bei 500 Clients ein Vielfaches des Speichers des Ratchet-WebSocket-Servers (eine Ereignisschleife).

| Fall | Ergebnis | Werte |
|---|---|---|
| Vergleich 13, Working Set bei 500 Clients | erfüllt | Verhältnis der Mediane 7.94, p (Holm) < 0.001 |

### H11: nicht bestätigt

Bei hohen Event-Raten erreichen die WebSocket-Varianten eine höhere nachhaltige Rate als die SSE-Varianten mit derselben Sprache und derselben Framework-Wahl (Erwartung aus dem Exposé).

| Fall | Ergebnis | Werte |
|---|---|---|
| node-minimal: WebSocket gegenüber SSE | gegenteil | 500 gegenüber mindestens 1000 Events/s |
| node-express: WebSocket gegenüber SSE | gegenteil | 500 gegenüber mindestens 1000 Events/s |
| php-minimal: WebSocket gegenüber SSE | unklar | mindestens 1000 gegenüber mindestens 1000 Events/s, Untergrenze, Reihenfolge offen |
| php-laravel: WebSocket gegenüber SSE | gegenteil | 400 gegenüber mindestens 1000 Events/s |

### Wortlaut für die Arbeit (englisch)

General decision rules:

- G1: A directional claim is supported if the test is significant after Holm correction and the median difference points in the predicted direction.
- G2: A claim of no difference or at most a small difference is assessed with the effect size (|δ| < 0.33), not with the absence of significance.
- G3: "A multiple" means a ratio of the medians of at least 2.
- G4: If a hypothesis covers several comparisons or load levels, it is supported if the condition holds in all cases and not supported if at least one case shows the opposite. Otherwise it is undecided, as it is when a required comparison has fewer than 20 valid pairs or is missing.

Replication: A result is replicated if block 2 shows the same direction of the median difference and the 95% confidence intervals of both blocks overlap. The effect size category is reported but is not a condition.

- **H1:** With Server-Sent Events, PHP-FPM requires a multiple of the memory that Node.js requires at 500 clients.
  *Supported if:* Comparisons 1 and 3 at 500 clients: the working set (variant and Redis) of PHP is at least twice that of Node.js, and the difference is significant.
- **H2:** At 10 clients, the latency differences are at most small (|δ| < 0.33).
  *Supported if:* All 13 comparisons at 10 clients: |δ| < 0.33 for the latency. Not supported as soon as one comparison shows |δ| ≥ 0.33 together with a significant difference.
- **H3:** From 10 to 500 clients, the latency differences between PHP and Node.js increase. The direction of the difference is open.
  *Supported if:* Comparisons 1 to 4: the absolute median difference of the latency is larger at 500 clients than at 10 clients and significant at 500 clients. Cliff's delta is not used here because it approaches its maximum already at 10 clients when a difference is consistent.
- **H4:** In the scaling series, PHP-FPM with Server-Sent Events is the first variant to reach a hard limit. The Node.js variants and the PHP WebSocket servers slow down gradually.
  *Supported if:* The PHP-FPM variants with Server-Sent Events (php-minimal-sse, php-laravel-sse and php-laravel-sse-queue) have the lowest capacity limits of all variants, and their served ratio drops by at least 5 percentage points between two consecutive steps (hard limit). The Node.js variants and the PHP WebSocket servers show no such drop up to the same step.
- **H5:** The framework effect is small for the event latency. For the connection setup time and the memory, it is considerably larger with Laravel than with Express.
  *Supported if:* Comparisons 5 to 8: |δ| < 0.33 for the latency at all load levels. For the connection setup time and the working set, the median difference between Laravel and the minimal implementation is larger than between Express and the minimal implementation at the same transport and load level, and the Laravel effect is significant.
- **H6:** The framework-based PHP WebSocket variant (php-laravel-ws) has a consistently higher latency than the framework-based Node.js WebSocket variant (node-express-ws), because every event passes through an additional internal HTTP call from the listener to Reverb.
  *Supported if:* Comparison 4: php-laravel-ws has a significantly higher latency at all three load levels.
- **H7:** The message queue increases the latency in both stacks, more so with Laravel than with BullMQ.
  *Supported if:* Comparisons 9 and 10: the queue variant has a significantly higher latency at all load levels, and the median difference is larger for Laravel (comparison 10) than for BullMQ (comparison 9).
- **H8:** With PHP and Server-Sent Events, Redis accounts for a substantial share of the total CPU time. For all other variants, its share is small.
  *Supported if:* At 500 clients, median share of Redis in the total CPU time over all valid runs of the variant in block 1: at least 25% for all PHP-FPM variants with Server-Sent Events (php-minimal-sse, php-laravel-sse and php-laravel-sse-queue, substantial) and below 10% for all other variants (small).
- **H9:** With Node.js, where both transports use the same runtime model, Server-Sent Events cause less overhead than WebSockets, that is, less CPU time and a smaller working set at the same load (expectation from the proposal).
  *Supported if:* Comparison 12: Server-Sent Events have a significantly lower CPU time and a significantly smaller working set at all load levels.
- **H10:** With PHP, the runtime model determines the transport comparison. PHP-FPM with Server-Sent Events (one worker per connection) requires a multiple of the memory of the Ratchet WebSocket server (one event loop) at 500 clients.
  *Supported if:* Comparison 13 at 500 clients: the working set of Server-Sent Events is at least twice that of WebSockets, and the difference is significant.
- **H11:** At high event rates, the WebSocket variants reach a higher maximum sustainable event rate than the Server-Sent Events variants with the same language and the same framework choice (expectation from the proposal).
  *Supported if:* In all four pairs of a Server-Sent Events variant and a WebSocket variant with the same language and framework choice, the WebSocket variant reaches the higher maximum sustainable event rate. Undecided in case of a tie, for example when both reach the highest step.

## Hinweise

- 2026-11-22T23-31-13-956Z_b1-c02-baseline: abgebrochen (Front-Nginx ließ sich nicht auf node-minimal-ws umschalten:
ssh: connect to host 192.168.50.10 port 22: Network is unreachable) — übersprungen (--include-aborted zum Einbeziehen)
- 2026-11-23T02-38-03-228Z_b1-c12-medium: abgebrochen (Git-Stand auf der SUT-Seite nicht lesbar: ssh: connect to host 192.168.50.10 port 22: Network is unreachable) — übersprungen (--include-aborted zum Einbeziehen)
