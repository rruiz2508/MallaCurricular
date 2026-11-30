# Manual de usuario — Sistema de Gestión de Malla Curricular

Presione F1 o el botón Ayuda F1 para abrir la ayuda contextual sin perder los datos que está editando.

## Ingreso y menú principal

1. Ingrese con el correo y la contraseña de su cuenta. Si no recuerda la contraseña, contacte al administrador; no comparta sus credenciales.

2. Después del ingreso, Inicio muestra las secciones disponibles según sus permisos. Abra Seguridad para administrar usuarios y roles, o Académico para consultar facultades y carreras.

3. El botón de menú permite mostrar u ocultar la navegación. El selector de tema cambia entre modo claro y oscuro; el avatar muestra los roles. Cerrar sesión termina el acceso de la cuenta en este navegador.

4. Presione F1 o el botón Ayuda F1 para consultar este manual. La ayuda se abre sobre la pantalla actual, incluso dentro de un formulario, sin guardar ni descartar lo escrito. Ciérrela con Cerrar manual o Escape para continuar.

## Catálogo de asignaturas

1. Busque por código o nombre y consulte la carga horaria y el estado.

2. Pulse Nueva asignatura, indique código, nombre, carga horaria y estado. Complete los códigos y horas disponibles y guarde.

3. La suma de horas teóricas y prácticas no puede superar la carga horaria total. El estado permite retirar una asignatura sin borrarla.

4. Use Editar para actualizar la asignatura. Eliminar requiere confirmación y puede estar impedido por su uso en una malla.

## Mallas curriculares

1. Consulte las versiones por carrera y estado. Pulse Nueva malla para registrar un plan en borrador.

2. Abra una malla y utilice Datos para editar sus atributos. Agregue asignaturas por semestre o actividades sin semestre.

3. Edite o quite asignaturas únicamente en borradores. Solo se permite eliminar una malla en borrador.

4. Nueva versión crea un borrador independiente; las versiones publicadas conservan su composición.

## Composición y versiones de mallas

1. Consulte semestres, créditos y asignaturas; Descargar PDF genera una copia del plan.

2. En borrador, Datos modifica el encabezado. Agregar al semestre incorpora una asignatura; Editar permite ajustar su ubicación y prerrequisitos.

3. Quite una asignatura únicamente si no afectará otras dependencias. Publicar fija la composición; Nueva versión crea un nuevo borrador y Archivar conserva el historial.

## Prerrequisitos

1. Seleccione una malla para consultar las materias y sus requisitos por semestre.

2. Abra la malla en borrador y edite la materia para agregar o quitar prerrequisitos. Deben pertenecer a semestres anteriores.

3. Las versiones publicadas no se editan; cree una nueva versión para introducir cambios.

## Equivalencias

1. Consulte el listado de asignaturas equivalentes.

2. Pulse Nueva equivalencia, seleccione dos asignaturas distintas y guarde. Puede editar su observación.

3. La equivalencia es simétrica y no puede repetirse ni vincular una asignatura consigo misma.

4. Elimine una equivalencia únicamente después de confirmar la operación.

## Versionado y vigencia

1. Consulte la promoción, la versión aplicable, el fin regular y el fin de vigencia.

2. Nueva promoción vincula una carrera y un año de ingreso a una malla publicada. Indique los años de gracia.

3. Use Editar para cambiar la malla o los años de gracia, o Eliminar para retirar una promoción confirmada.

## Consultas y reportes

1. Seleccione Malla por carrera para consultar el plan, sus horas y créditos por semestre.

2. Elija una carrera y una versión; Descargar PDF exporta la consulta.

3. En Vigencia de promociones consulte los períodos aplicables por carrera y estado. Las consultas no modifican los datos académicos.

## Reporte de vigencia de promociones

1. Filtre por carrera y estado para consultar las promociones y su malla asociada.

2. El fin regular y de vigencia se calculan en el sistema según año de ingreso, duración y gracia.

3. Descargue el resultado filtrado en CSV. Para modificar una promoción, vaya al módulo Académico > Promociones.

## Seguridad y acceso

1. Desde Seguridad elija Usuarios o Roles y permisos. Las acciones de gestión solo están disponibles para cuentas con los permisos correspondientes.

2. Usuarios permite consultar cuentas, crear usuarios, editar sus datos y roles, desactivarlos o cambiar su contraseña. Roles y permisos permite consultar y mantener roles y sus permisos.

3. Las bajas y los cambios de permisos afectan el acceso al sistema. Revise los datos y mensajes antes de confirmar una operación.

## Usuarios

1. Consulta: la tabla muestra nombre, correo, roles y estado de cada cuenta. Si hay varias páginas, use los controles de paginación.

2. Alta: pulse Nuevo usuario e indique correo válido, contraseña de al menos ocho caracteres, nombre, apellido y los roles que correspondan. Guardar crea la cuenta; Cancelar cierra el formulario sin guardarla.

3. Modificación: pulse Editar en la fila. Puede cambiar nombre, apellido, estado y roles; el correo no se modifica desde este formulario. Revise la selección antes de Guardar.

4. Baja lógica: edite al usuario y desmarque Activo. Esta versión no elimina físicamente las cuentas desde la pantalla. No puede desactivar su propia cuenta y debe quedar al menos un administrador activo.

5. Cambiar contraseña abre un formulario para establecer una nueva contraseña. No muestra ni recupera la anterior. Solo confirme esa acción cuando esté autorizada.

6. Si aparece un mensaje de error, revise el correo, los campos obligatorios, los roles y la conexión. La existencia del botón no implica que una operación haya terminado: compruebe la tabla después de guardar.

## Roles y permisos

1. Consulta: la tabla muestra rol, descripción, cantidad de permisos, usuarios asignados y estado. La etiqueta sistema identifica roles protegidos.

2. Alta: pulse Nuevo rol, ingrese nombre y descripción, seleccione los permisos por módulo y revise el estado Activo. Guardar registra el rol; Cancelar descarta el formulario.

3. Modificación: pulse Editar, ajuste los datos y permisos permitidos y confirme con Guardar. Los permisos son un catálogo del sistema: aquí se asignan a roles, no se crean permisos nuevos.

4. Eliminación: use Eliminar únicamente en un rol personalizado sin usuarios asignados y confirme el mensaje. Los roles de sistema no se pueden renombrar ni eliminar. El administrador conserva sus permisos y no puede desactivarse.

5. Si un rol tiene usuarios, revise primero sus asignaciones con el responsable del sistema. No quite permisos ni cambie roles de cuentas existentes solo para realizar una demostración.

## Estructura académica

1. Desde Académico abra Facultades o Carreras. Primero se registran las facultades y luego las carreras que pertenecen a ellas.

2. Cada pantalla muestra sus registros y las acciones habilitadas para su cuenta. Un usuario con permiso de consulta no dispone de las mismas acciones que un administrador.

3. La baja lógica conserva el registro y lo marca inactivo. La eliminación física, cuando está disponible, está sujeta a relaciones y restricciones del sistema.

## Facultades

1. Consulta: la tabla presenta código, nombre y estado. Use la paginación cuando existan más registros de los que caben en una página.

2. Alta: pulse Nueva facultad, complete Código y Nombre y revise Activa. Guardar registra los datos; Cancelar cierra sin guardar.

3. Modificación: pulse Editar en la facultad correspondiente, ajuste los datos y confirme con Guardar. No se permiten códigos o nombres duplicados.

4. Baja lógica: en Editar desmarque Activa y guarde. Si está habilitada la eliminación, solo se permite para facultades sin carreras asociadas; confirme únicamente cuando corresponda. La disponibilidad depende de los permisos y del entorno.

5. Los errores se muestran en el formulario. Corrija los campos o cancele; no repita el guardado si todavía está esperando la respuesta.

## Carreras

1. Consulta: la tabla muestra código, nombre, facultad, duración en semestres y estado de cada carrera.

2. Alta: pulse Nueva carrera, seleccione una facultad activa y complete Código y Nombre. Indique duración en semestres y título otorgado cuando corresponda. Revise Activa y pulse Guardar, o Cancelar para salir sin guardar.

3. Modificación: pulse Editar para cambiar los datos, la facultad, el título, la duración o el estado y revise el resultado después de Guardar.

4. Baja lógica: desmarque Activa en el formulario de edición. Conserva el registro y sus relaciones.

5. Eliminación física: pulse Eliminar en la fila y confirme solo si la operación está autorizada. Una carrera con mallas o promociones asociadas no se puede eliminar; puede utilizar la baja lógica.

6. Si aparece un error, revise los campos, la facultad seleccionada y las relaciones de la carrera. El cierre del formulario con Cancelar no modifica registros.
