# Pruebas de pantalla — inicio de sesión y ayuda F1

Fecha: 14 de diciembre de 2026. Casos CA-01, CA-20, MC-01 y MC-20 de la planilla de prueba de ABM, que solo se pueden verificar en la interfaz.

## Entorno

- Windows 11, aplicación en modo autónomo en `http://localhost:8000`, con el frontend recompilado desde `main` (`26e699b`).
- Navegador Microsoft Edge automatizado con Playwright. El inicio de sesión lo hizo una persona, con una cuenta de rol `administrador`.
- Base de Supabase del proyecto. No se guardó ningún formulario y las escrituras contra `/api` estaban bloqueadas en el navegador; no hubo intentos.

## Resultados

| Caso | Resultado | Observado |
|---|---|---|
| CA-01 Inicio de sesión y catálogo | Aprobado (ver incidencia 1) | Sesión sin el error "Token inválido o vencido". Académico muestra Asignaturas y Equivalencias. El listado carga 192 asignaturas, incluida INFO-110. |
| CA-20 Ayuda F1 en Nueva asignatura | Aprobado | F1 abre "Catálogo de asignaturas". Al cerrar, el formulario conserva código, nombre y carga horaria. |
| MC-01 Listado de mallas | Aprobado | El listado carga 7 mallas sin errores de sesión. |
| MC-20 Ayuda F1 en composición | Aprobado | F1 abre "Composición y versiones de mallas". Al cerrar, la pantalla sigue igual. |

## Incidencias

1. **Página en blanco en modo autónomo (corregida).** El registro de Windows del equipo asociaba `.js` con `text/plain` y el navegador rechazaba el módulo. Los casos se ejecutaron corrigiendo el tipo en un lanzador temporal; después se fijó en `backend/app/main.py`, con su prueba en `backend/tests/test_modo_autonomo.py`, y se comprobó que la pantalla de ingreso carga.
2. **Perfil no disponible (configuración local).** La contraseña de `DATABASE_URL` no era la vigente y `/api/v1/me` respondía 500. Se resolvió actualizando `backend/.env`.

## Alcance y límites

- MC-20 se hizo sobre una malla en borrador existente, sin modificarla, porque la malla de prueba de MC-02 no está en la base.
- La tecla F1 la envió el navegador automatizado.
- Las capturas de cada caso se conservan fuera del repositorio, porque muestran datos académicos y el repositorio es público.
- El resto de los casos de la planilla no forma parte de este registro.
