# Balance Report · Universo 404: Baraja del Fin v2.1

## Objetivo

Unificar la mejora visual ultra premium con una expansión real de contenido sin romper el balance.

## Cambios de contenido

- 128 cartas totales.
- 32 combos detectables.
- 17 anomalías/jefes en biblioteca.
- 15 reliquias.
- 7 maldiciones.
- 8 eventos diarios con efectos reales.

## Cambios de balance

- El mazo Mono fue reforzado con una selección inicial más estable.
- Se mantuvo la campaña principal en 18 capítulos.
- Se conservaron objetivos exigentes, pero no arbitrarios.
- Los eventos diarios añaden variedad sin depender de conexión externa.

## Simulación heurística

Se ejecutó una simulación con bot de decisión simple:
- 50 partidas por mazo
- selección de mejores subconjuntos de mano
- compra de cartas/reliquias con valoración heurística
- curación y purga cuando conviene
- sin eventos diarios, para medir el balance base limpio

| Mazo | Partidas | Victorias | Winrate | Capítulo medio | Capítulo mediano | Puntuación media |
|---|---:|---:|---:|---:|---:|---:|
| Omega | 50 | 20 | 40% | 16,16 | 17 | 193.003 |
| Puerta 404 | 50 | 14 | 28% | 13,48 | 13 | 149.477 |
| Mono | 50 | 18 | 36% | 16,36 | 17 | 193.507 |
| Evangelio | 50 | 18 | 36% | 16,20 | 17 | 204.886 |

## Lectura

- **Omega** sigue siendo el mazo más claro y estable.
- **Puerta 404** continúa siendo el mazo técnico y más difícil.
- **Mono** ya no queda castigado en exceso; mantiene identidad agresiva pero ahora puede ganar.
- **Evangelio** se mantiene sólido por recuperación y sinergias de nombre/fe.

## Veredicto

El balance base queda en una zona razonable para un roguelike corto: difícil, rejugable y con personalidad.

## Pendiente comercial real

Para venderlo o publicarlo como juego final absoluto, aún sería recomendable:
- playtesting humano largo
- analítica local opcional
- ajustes finos por reliquia/evento
- arte manual opcional para cartas clave
