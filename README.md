# ARA 1917 — Grilling and Fire Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Embers, thickness and rest — a notebook for the fire, not a guess.**

A grilling notebook: from cut, thickness, target doneness, grill temperature and weight it estimates minutes per side, total time, pull temperature (with carryover), resting time and a flip schedule you can actually follow at the grate.

Local-first and private: it runs only on `127.0.0.1:19170`, with zero
dependencies (standard library only), no cloud, no telemetry.
The web interface is trilingual (English by default, Português, Español)
with a visible selector and a saved preference.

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

![chart](assets/grafico.svg)

## Run

```sh
make demo        # deterministic offline demo
./bin/ara1917 grill exemplo/grelha.json
./bin/ara1917 grafico assets/grafico.svg
./bin/ara1917 serve   # http://127.0.0.1:19170
./bin/ara1917 --version
```

Input fields: `cut, thickness_cm, doneness (rare|medium-rare|medium|medium-well|well), grill_temp_c, weight_g` (exemplo/grelha.json).

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1917","porta":19170}`
- `GET /api/demo` → demo result as JSON
- `POST /api/grill` with the example JSON → result as JSON

## Tests

```sh
make check   # tests (incl. EN/PT/ES parity) + chart byte-diff + demo + example
```

## Privacy

Everything stays on your machine. No network calls, no accounts, no tracking.

## Honest limits

Honest limits: times are estimates — thickness, fat, wind and ember heat vary. Always verify with a thermometer; ground meat and poultry must reach safe internal temperatures (71 °C / 74 °C).

## License

MIT © 2026 allyxzs
