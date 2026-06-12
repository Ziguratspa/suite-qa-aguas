# Suite de Pruebas SQL - Planta de Tratamiento de Aguas

[![Version](https://img.shields.io/badge/version-1.0.0-blue)]()
[![SQLite](https://img.shields.io/badge/SQLite-3.0-green)]()
[![Playwright](https://img.shields.io/badge/Playwright-1.40-orange)]()

## Descripcion

Suite de pruebas automatizadas para validar la calidad del agua y operaciones de una planta de tratamiento. Desarrollado para puesto de QA Automatizador Junior.

## Pruebas Implementadas

| Prueba | Regla de Negocio |
|--------|------------------|
| pH del agua | Debe estar entre 6.5 y 8.5 |
| Stock de cloro | Minimo 800 litros |
| Turbiedad | Maximo 4.0 NTU |
| Correlacion critica | pH bajo + Stock bajo |

## Tecnologias

- SQLite - Base de datos
- Playwright - Automatizacion
- Node.js - Ejecucion

## Estructura del Proyecto

suite-qa-aguas/
├── pruebas.sql
├── playwright-tests.spec.js
├── playwright.config.js
├── package.json
├── .gitignore
├── README.md
└── planta_tratamiento.db

## Como Ejecutar (en TERMINAL)

### Opcion 1: SQLite directo

sqlite3 planta_tratamiento.db < pruebas.sql

Salida esperada:
=== PRUEBA 1: pH fuera de rango ===
=== PRUEBA 2: Stock critico ===
2026-06-07|780
=== PRUEBA 3: Turbiedad alta ===
2026-06-07|00:00:00|4.5
2026-06-07|04:00:00|5.1
=== PRUEBA 4: JOIN entre tablas ===
2026-06-07|00:00:00|6.8|4.5|780
2026-06-07|04:00:00|6.6|5.1|780

### Opcion 2: Playwright

npm install
npx playwright install chromium
npx playwright test
npx playwright show-report

### Opcion 3: npm scripts

npm test
npm run sql
npm run report

## Resultados de la Ejecucion

| Prueba | Resultado | Explicacion |
|--------|-----------|-------------|
| PRUEBA 1: pH | PASO | Todas las muestras tienen pH entre 6.5 y 8.5 |
| PRUEBA 2: Stock | FALLO | 1 dia con stock bajo: 780 litros |
| PRUEBA 3: Turbiedad | FALLO | 2 muestras con turbiedad alta: 4.5 y 5.1 NTU |
| PRUEBA 4: JOIN | ALERTA | 2 casos de correlacion critica |

## Esquema de la Base de Datos

Tabla: muestreo_calidad
- id_muestreo INTEGER PRIMARY KEY
- fecha DATE NOT NULL
- hora_muestra TIME NOT NULL
- caudal_lps DECIMAL(8,2)
- temp_celsius DECIMAL(4,1)
- ph DECIMAL(3,2)
- cloro_residual_mg DECIMAL(5,3)
- solidos_suspendidos_mg DECIMAL(6,2)
- turbiedad_ntu DECIMAL(5,2)

Tabla: operaciones_diarias
- id_operacion INTEGER PRIMARY KEY
- fecha DATE NOT NULL UNIQUE
- consumo_kwh DECIMAL(10,2)
- horometro_electricidad_hs DECIMAL(10,1)
- stock_cloro_litros DECIMAL(8,2)
- stock_cloruro_ferrico_litros DECIMAL(8,2)

Tabla: alertas_operacionales
- id_alerta INTEGER PRIMARY KEY
- fecha DATE NOT NULL
- hora TIME NOT NULL
- tipo_alerta VARCHAR(50)
- descripcion TEXT
- nivel_critico VARCHAR(20)

## Solucion de Problemas

Verificar tablas:
sqlite3 planta_tratamiento.db ".tables"

Reinstalar Playwright:
npx playwright install chromium --force

Instalar SQLite en macOS:
brew install sqlite3

## Integracion Continua (GitHub Actions)

name: Pruebas SQL
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npx playwright install chromium
      - run: npx playwright test

## Interpretacion de Resultados

| Resultado | Significado | Accion Requerida |
|-----------|-------------|------------------|
| PASO | Cumple regla de negocio | Monitoreo normal |
| FALLO | Violacion de regla | Investigar causa |
| ALERTA | Correlacion critica | Revisar procesos |

En los datos de prueba incluidos:
- Stock bajo (780L) -> Requiere reabastecimiento urgente
- Turbiedad alta (4.5, 5.1 NTU) -> Revisar sistema de filtracion
- Correlacion detectada -> Posible problema en dosificacion

## Autor

Oliver Adrian Rubio Rauld
GitHub: https://github.com/ziguratspa

## Version

1.0.0 - Junio 2026

## Clonar y Ejecutar

git clone https://github.com/ziguratspa/suite-qa-aguas.git
cd suite-qa-aguas
sqlite3 planta_tratamiento.db < pruebas.sql

---

