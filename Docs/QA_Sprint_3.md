# QA de integración — Sprint 3

> Registro histórico del 30/11/2026. Las pruebas de pantalla posteriores están en [QA_Pruebas_Pantalla.md](QA_Pruebas_Pantalla.md).

Fecha: 30 de noviembre de 2026.

La integración parte de `main` (`a6b4173`) y conserva las contribuciones existentes de backend, autenticación, migraciones, reportes, paginación y documentación. No se ejecutaron migraciones, pruebas contra la base de datos de producción ni cambios de datos durante esta integración.

## Alcance

- Ayuda contextual F1 disponible sin abandonar la pantalla ni descartar formularios, con manual de los siete módulos, restauración de foco y cierre mediante teclado.
- Se mantiene el acceso de ayuda de la cabecera y la ruta de manual de página completa.
- Reporte de vigencia: filtros por carrera y estado (todos, vigente, vencida) y exportación CSV de todos los resultados filtrados; se conservan orden, paginación y años restantes.
- Flujo automatizado de QA para frontend y backend. Las protecciones del último administrador se prueban con objetos simulados, sin intervenir cuentas reales.

## Resultado de la ejecución local

| Control | Resultado |
| --- | --- |
| `npm ci` | Correcto; auditoría de dependencias: 0 vulnerabilidades informadas |
| `npm test` | 23 pruebas aprobadas |
| `npm run build` | Compilación TypeScript y Vite correcta |
| `pytest -q` | 37 pruebas aprobadas |
| `ruff check .` | Correcto |
| `mypy app` | Sin errores en 19 archivos |

Vite informó una advertencia no bloqueante por el tamaño de un paquete del frontend. No se realizaron cambios en la aplicación desplegada como parte de este Pull Request.
