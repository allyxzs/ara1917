# ARA 1917 — Grilling and Fire Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Brasa, espessura e descanso — um caderno para o fogo, não um chute.**

Um caderno de grelha: a partir de corte, espessura, ponto desejado, temperatura da grelha e peso, estima minutos por lado, tempo total, temperatura de retirada (com subida residual), tempo de descanso e uma agenda de viradas para seguir na grelha.

Local e privado: roda só em `127.0.0.1:19170`, com zero dependências
(só biblioteca padrão), sem nuvem, sem telemetria.
A interface web é trilíngue (inglês padrão, português, espanhol) com
seletor visível e preferência salva.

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

## Como rodar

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

## Testes

```sh
make check   # testes (incl. paridade EN/PT/ES) + diff do gráfico + demo + exemplo
```

## Privacidade

Tudo fica na sua máquina. Sem chamadas de rede, sem contas, sem rastreio.

## Limites honestos

Limites honestos: tempos são estimativas — espessura, gordura, vento e brasa variam. Confira sempre com termômetro; carne moída e aves devem atingir temperaturas internas seguras (71 °C / 74 °C).

## Licença

MIT © 2026 allyxzs
