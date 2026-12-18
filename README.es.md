# ARA 1917 — Grilling and Fire Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Brasas, grosor y reposo: un cuaderno para el fuego, no una adivinanza.**

Un cuaderno de parrilla: desde el corte, grosor, punto deseado, temperatura de la parrilla y peso, estima minutos por lado, tiempo total, temperatura de retiro (con subida residual), reposo y un horario de vueltas para seguir en la rejilla.

Local y privado: corre solo en `127.0.0.1:19170`, con cero dependencias
(solo biblioteca estándar), sin nube, sin telemetría.
La interfaz web es trilingüe (inglés por defecto, portugués, español) con
selector visible y preferencia guardada.

## Demo

```
ARA 1917 — Grilling and Fire Notebook (demo, 2026-12-18)
ribeye 3.2 cm — medium-rare in 10.8 min + 8 min rest
Temper        30-45 min out of the fridge     Cold centre + hot grate = grey band. Pat dry, salt well.
Ember check   260 °C grate                    Hand test: 2-3 seconds at grate height for searing heat.
Side A        5.4 min                         Lay away from you, do not press. Flip every 2.7 min for even cooking.
Side B        5.4 min                         Watch the edges: fat flare-ups get a move to the cool zone, not water.
Pull          51 °C internal                  Carryover adds ~4 °C while resting, landing at 55 °C (medium-rare).
Rest          8 min, tented                   Juices redistribute; slicing early spills them on the board.
Slice         against the grain               Ground meat 71 °C and poultry 74 °C are safety floors, not preferences.
per side 5.4 min · total 10.8 min · pull 51 °C · target 55 °C · rest 8 min
```

![print](assets/print.png)

![gráfico](assets/grafico.svg)

## Cómo ejecutar

```sh
make demo        # deterministic offline demo
./bin/ara1917 grill exemplo/grelha.json
./bin/ara1917 grafico assets/grafico.svg
./bin/ara1917 serve   # http://127.0.0.1:19170
./bin/ara1917 --version
```

Campos de entrada: `cut, thickness_cm, doneness (rare|medium-rare|medium|medium-well|well), grill_temp_c, weight_g` (exemplo/grelha.json).

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1917","porta":19170}`
- `GET /api/demo` → demo result as JSON
- `POST /api/grill` with the example JSON → result as JSON

## Pruebas

```sh
make check   # pruebas (incl. paridad EN/PT/ES) + diff del gráfico + demo + ejemplo
```

## Privacidad

Todo queda en tu máquina. Sin llamadas de red, sin cuentas, sin rastreo.

## Límites honestos

Límites honestos: los tiempos son estimaciones; grosor, grasa, viento y brasas varían. Verifica siempre con termómetro; la carne molida y el pollo deben alcanzar temperaturas internas seguras (71 °C / 74 °C).

## Licencia

MIT © 2026 allyxzs
