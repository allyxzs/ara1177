# ARA 1177 — Diario de Neurodiversidad

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Tarjetas flotantes para cada día: ánimo, energía, sentidos, sueño.**

Un diario privado de ánimo, energía, carga sensorial y sueño. Los patrones aparecen con amabilidad: medias, tendencia, etiquetas frecuentes, sin juicio ni nube.

## Qué hace

- Medias de ánimo, energía, carga sensorial y sueño, más tendencia del ánimo
- Índice de bienestar 0-100 y etiquetas más frecuentes
- Cada día flota como tarjeta propia: destacan los mejores y los duros
- {"entries":[{"date":"2026-12-10","mood":6,"energy":5,"sensory":7,"sleep_hours":6.5,"tags":["oficina"]}]} — mood/energy/sensory 0-10.

## Demo (sin conexión, datos ficticios, fecha de referencia 2026-12-17)

```console
$ ./bin/ara1177 demo
ARA 1177 — Diario de Neurodiversidad (demo, 2026-12-17)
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

## Cómo ejecutar

```console
./bin/ara1177 serve          # http://127.0.0.1:11770/
./bin/ara1177 demo           # offline demo
./bin/ara1177 diary exemplo/diario.json
./bin/ara1177 grafico assets/grafico.svg
./bin/ara1177 --version
make check                  # tests + chart diff + demo + example
```

Abre http://127.0.0.1:PORT/ — inglés por defecto, selector EN/PT/ES con preferencia guardada. Language: TypeScript, standard library only, zero dependencies.

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1177","porta":11770}`
- `GET /api/demo` → demo summary as JSON
- `POST /api/diary` → summary for your JSON input

## Pruebas

```console
make test
```

Las pruebas cubren el núcleo, la página trilingüe (mismas claves i18n en EN/PT/ES, selector, localStorage, inglés por defecto) y los tres README.

## Privacidad

Todo corre en tu máquina en 127.0.0.1:PORT. Sin cuenta, sin nube, sin telemetría, sin peticiones externas; tus datos no salen del dispositivo.

## Límites honestos

Límites honestos: organizador local y privado, basado solo en lo que registras. No diagnostica nada y no sustituye a un profesional de salud, educación o apoyo; en crisis o riesgo, busca ayuda cualificada o emergencias locales.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE). Changes: [CHANGELOG.md](CHANGELOG.md).
