-- Suite de Pruebas - Planta Tratamiento de Aguas
-- Version corregida - Sin caracteres especiales

.print ''
.print '=========================================='
.print '   SUITE DE PRUEBAS - CALIDAD DEL AGUA   '
.print '=========================================='
.print ''

.print '=== PRUEBA 1: pH fuera de rango (normal 6.5-8.5) ==='
SELECT fecha, hora_muestra, ph 
FROM muestreo_calidad 
WHERE ph < 6.5 OR ph > 8.5;

.print ''
.print '=== PRUEBA 2: Stock de cloro critico (minimo 800L) ==='
SELECT fecha, stock_cloro_litros 
FROM operaciones_diarias 
WHERE stock_cloro_litros < 800;

.print ''
.print '=== PRUEBA 3: Turbiedad elevada (max 4.0 NTU) ==='
SELECT fecha, hora_muestra, turbiedad_ntu 
FROM muestreo_calidad 
WHERE turbiedad_ntu > 4.0;

.print ''
.print '=== PRUEBA 4: JOIN - Correlacion pH bajo + Stock bajo ==='
SELECT 
    m.fecha,
    m.hora_muestra,
    m.ph,
    m.turbiedad_ntu,
    o.stock_cloro_litros
FROM muestreo_calidad m
JOIN operaciones_diarias o ON m.fecha = o.fecha
WHERE m.ph < 7.0 AND o.stock_cloro_litros < 800;

.print ''
.print '=== RESUMEN FINAL ==='
SELECT 'Total pH fuera rango' as indicador, COUNT(*) as valor 
FROM muestreo_calidad 
WHERE ph < 6.5 OR ph > 8.5

UNION ALL

SELECT 'Total stock bajo', COUNT(*) 
FROM operaciones_diarias 
WHERE stock_cloro_litros < 800

UNION ALL

SELECT 'Total turbiedad alta', COUNT(*) 
FROM muestreo_calidad 
WHERE turbiedad_ntu > 4.0

UNION ALL

SELECT 'Casos JOIN (pH bajo + stock bajo)', COUNT(*) 
FROM muestreo_calidad m 
JOIN operaciones_diarias o ON m.fecha = o.fecha 
WHERE m.ph < 7.0 AND o.stock_cloro_litros < 800;

.print ''
.print '=== FIN DE LA SUITE ==='
