# ARA 1177 — Diário de Neurodiversidade

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Cartões flutuantes para cada dia — humor, energia, sentidos, sono.**

Um diário privado de humor, energia, carga sensorial e sono. Padrões surgem com gentileza: médias, tendência, tags frequentes — sem julgamento, sem nuvem.

## O que faz

- Médias de humor, energia, carga sensorial e sono, mais tendência do humor
- Índice de bem-estar 0-100 e tags mais frequentes
- Cada dia flutua como cartão próprio — melhores e mais difíceis se destacam
- {"entries":[{"date":"2026-12-10","mood":6,"energy":5,"sensory":7,"sleep_hours":6.5,"tags":["escritório"]}]} — mood/energy/sensory 0-10.

## Demo (offline, dados fictícios, data de referência 2026-12-17)

```console
$ ./bin/ara1177 demo
ARA 1177 — Diário de Neurodiversidade (demo, 2026-12-17)
- 2026-12-10 mood 5.0  E4 S8 6h office,noise
- 2026-12-11 mood 6.5  E6 S5 7h home,walk
- 2026-12-12 mood 4.5  E3 S9 5.5h office,meeting
- 2026-12-13 mood 7.0  E7 S3 8h home,drawing
- 2026-12-14 mood 6.0  E5 S6 7h walk,friends
- 2026-12-15 mood 7.5  E8 S4 7.5h home,drawing
wellbeing 59/100 (rising) · avg mood 6.08 · avg sleep 6.83h · trend +1.5 · tags home, drawing, office · best 2026-12-15 hardest 2026-12-12
Note: it does not diagnose; it only reflects what you record.
```

![print](assets/print.png)

![chart](assets/grafico.svg)

## Como rodar

```console
./bin/ara1177 serve          # http://127.0.0.1:11770/
./bin/ara1177 demo           # offline demo
./bin/ara1177 diary exemplo/diario.json
./bin/ara1177 grafico assets/grafico.svg
./bin/ara1177 --version
make check                  # tests + chart diff + demo + example
```

Abra http://127.0.0.1:PORT/ — inglês por padrão, seletor EN/PT/ES com preferência salva. Language: TypeScript, standard library only, zero dependencies.

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1177","porta":11770}`
- `GET /api/demo` → demo summary as JSON
- `POST /api/diary` → summary for your JSON input

## Testes

```console
make test
```

Os testes cobrem o núcleo, a página trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, localStorage, inglês padrão) e os três READMEs.

## Privacidade

Tudo roda na sua máquina em 127.0.0.1:PORT. Sem conta, sem nuvem, sem telemetria, sem requisições externas; seus dados não saem do aparelho.

## Limites honestos

Limites honestos: organizador local e privado, baseado só no que você registra. Não diagnostica nada e não substitui profissional de saúde, educação ou apoio; em crise ou risco, procure ajuda qualificada ou emergência local.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE). Changes: [CHANGELOG.md](CHANGELOG.md).
