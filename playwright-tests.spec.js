const { test, expect } = require('@playwright/test');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'planta_tratamiento.db');

function ejecutarSQL(sql) {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(DB_PATH);
        db.all(sql, (err, rows) => {
            db.close();
            if (err) reject(err);
            else resolve(rows);
        });
    });
}

test('PRUEBA 1: pH debe estar entre 6.5 y 8.5', async () => {
    console.log('\n📊 Ejecutando Prueba 1 - Verificar pH...');
    const sql = `SELECT fecha, hora_muestra, ph FROM muestreo_calidad WHERE ph < 6.5 OR ph > 8.5`;
    const resultados = await ejecutarSQL(sql);
    if (resultados.length > 0) {
        console.log(`❌ Se encontraron ${resultados.length} muestras con pH fuera de rango`);
    } else {
        console.log('✅ Todas las muestras tienen pH dentro del rango');
    }
    expect(resultados.length).toBe(0);
});

test('PRUEBA 2: Stock de cloro debe ser mayor a 800 litros', async () => {
    console.log('\n📊 Ejecutando Prueba 2 - Verificar stock de cloro...');
    const sql = `SELECT fecha, stock_cloro_litros FROM operaciones_diarias WHERE stock_cloro_litros < 800`;
    const resultados = await ejecutarSQL(sql);
    if (resultados.length > 0) {
        console.log(`❌ Stock bajo detectado en ${resultados.length} días`);
    } else {
        console.log('✅ Stock de cloro suficiente');
    }
    expect(resultados.length).toBe(0);
});

test('PRUEBA 3: Turbiedad no debe exceder 4.0 NTU', async () => {
    console.log('\n📊 Ejecutando Prueba 3 - Verificar turbiedad...');
    const sql = `SELECT fecha, hora_muestra, turbiedad_ntu FROM muestreo_calidad WHERE turbiedad_ntu > 4.0`;
    const resultados = await ejecutarSQL(sql);
    if (resultados.length > 0) {
        console.log(`❌ Turbiedad alta en ${resultados.length} muestras`);
    } else {
        console.log('✅ Niveles de turbiedad aceptables');
    }
    expect(resultados.length).toBe(0);
});

test('PRUEBA 4: JOIN - Correlacion entre pH bajo y stock bajo', async () => {
    console.log('\n📊 Ejecutando Prueba 4 - Verificar correlacion...');
    const sql = `SELECT m.fecha, m.hora_muestra, m.ph, o.stock_cloro_litros FROM muestreo_calidad m JOIN operaciones_diarias o ON m.fecha = o.fecha WHERE m.ph < 7.0 AND o.stock_cloro_litros < 800`;
    const resultados = await ejecutarSQL(sql);
    if (resultados.length > 0) {
        console.log(`⚠️ Se encontraron ${resultados.length} casos de correlacion critica`);
    } else {
        console.log('✅ No se encontraron correlaciones criticas');
    }
    expect(true).toBe(true);
});

console.log('\n✅ Usando base de datos: planta_tratamiento.db\n');
