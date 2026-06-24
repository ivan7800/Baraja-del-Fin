# Universo 404 · Baraja del Fin

Roguelike narrativo de cartas para **GitHub Pages**, inspirado en los universos literarios de **I. Roig**.

Versión **2.1 Ultra Premium + Content Pack**:
- acabado visual más elegante
- fondos dinámicos y skins nuevas
- iconografía procedural ampliada
- más cartas, combos, reliquias, maldiciones y jefes
- eventos diarios con reglas jugables
- balance revisado de nuevo con simulación heurística

## Qué es

Cada partida es una novela rota.
Juegas cartas, detectas combos, acumulas impacto narrativo, sobrevives a anomalías y cruzas una campaña principal compacta de **18 capítulos** hasta cerrar el Archivo Negro.

## Contenido

- 4 mazos jugables:
  - El Criterio Omega
  - Puerta 404
  - Los hijos del Mono
  - El Evangelio del Nombre Devorado
- **128 cartas únicas**
- **32 combos detectables**
- **17 anomalías/jefes** en biblioteca
- **15 reliquias**
- **7 maldiciones**
- **8 eventos diarios especiales**
- recompensas, tienda, pactos, curación y eliminación de cartas
- guardado local, exportación e importación de partida
- música generativa local con Web Audio API
- responsive para móvil, tablet y escritorio
- sin dependencias externas
- 100% estático: listo para GitHub Pages

## Novedades visuales 2.1

- Nuevas skins: **Nocturne 404**, **Búnker Sant Adrià** y **Ángel dormido**.
- Fondos cinematográficos dinámicos.
- Rejilla ambiental sutil.
- Brillos radiales y capas atmosféricas.
- Cartas míticas y raras con tratamiento visual diferenciado.
- Panel de evento diario integrado en la mesa.

## Novedades de contenido 2.1

- 32 cartas nuevas repartidas entre los cuatro universos.
- 8 combos nuevos:
  - Agua Negra
  - Ley sin Nombre
  - Subsuelo Abierto
  - Familia Rebobinada
  - Ángel Máquina
  - Multitud Vacía
  - Cuerpo Archivado
  - Tres Mitologías
- 7 reliquias nuevas.
- 3 maldiciones nuevas.
- 4 jefes extendidos añadidos a biblioteca.
- Eventos diarios con modificadores reales de objetivo, economía, curación, descarte o impacto.

## Balance y playtesting

Se incluye **BALANCE_REPORT.md**.

Última simulación heurística: 50 partidas por mazo.

| Mazo | Victorias | Winrate | Capítulo medio | Capítulo mediano |
|---|---:|---:|---:|---:|
| Omega | 20/50 | 40% | 16,16 | 17 |
| Puerta 404 | 14/50 | 28% | 13,48 | 13 |
| Mono | 18/50 | 36% | 16,36 | 17 |
| Evangelio | 18/50 | 36% | 16,20 | 17 |

## Estructura

```text
universo-404-baraja-del-fin/
├── index.html
├── README.md
├── LICENSE
├── AUDIT_REPORT.md
├── BALANCE_REPORT.md
├── css/
├── js/
│   ├── app.js
│   ├── audio.js
│   ├── cards.js
│   ├── combos.js
│   ├── enemies.js
│   ├── events.js
│   ├── game.js
│   ├── save.js
│   ├── shop.js
│   └── ui.js
└── assets/
```

## Cómo subirlo a GitHub Pages

1. Sube el contenido del proyecto a un repositorio.
2. Ve a **Settings → Pages**.
3. En **Source**, elige la rama principal y la carpeta raíz `/`.
4. Guarda.
5. Abre la URL pública de GitHub Pages.

## Licencia

Proyecto incluido con licencia MIT para el código del prototipo.
El universo, nombres y contenido narrativo pertenecen a su autor.
