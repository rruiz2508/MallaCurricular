export interface ManualSection {
  id: string;
  title: string;
  paths: string[];
  steps: string[];
}

/** Manual contextual: las operaciones disponibles dependen del rol y las relaciones. */
export const manual: ManualSection[] = [
  {
    id: "ingreso",
    title: "Ingreso y menú principal",
    paths: ["/", "/ayuda"],
    steps: [
      "Ingrese con el correo y la contraseña de su cuenta. Si no recuerda la contraseña, contacte al administrador; no comparta sus credenciales.",
      "Después del ingreso, Inicio muestra las secciones disponibles según sus permisos. Abra Seguridad para administrar usuarios y roles, o Académico para consultar facultades y carreras.",
      "El botón de menú permite mostrar u ocultar la navegación. El selector de tema cambia entre modo claro y oscuro; el avatar muestra los roles. Cerrar sesión termina el acceso de la cuenta en este navegador.",
      "Presione F1 o el botón Ayuda F1 para consultar este manual. La ayuda se abre sobre la pantalla actual, incluso dentro de un formulario, sin guardar ni descartar lo escrito. Ciérrela con Cerrar manual o Escape para continuar.",
    ],
  },
  {
    id: "asignaturas", title: "Catálogo de asignaturas", paths: ["/academico/asignaturas"],
    steps: [
      "Busque por código o nombre y consulte la carga horaria y el estado.",
      "Pulse Nueva asignatura, indique código, nombre, carga horaria y estado. Complete los códigos y horas disponibles y guarde.",
      "La suma de horas teóricas y prácticas no puede superar la carga horaria total. El estado permite retirar una asignatura sin borrarla.",
      "Use Editar para actualizar la asignatura. Eliminar requiere confirmación y puede estar impedido por su uso en una malla.",
    ],
  },
  {
    id: "mallas", title: "Mallas curriculares", paths: ["/academico/mallas"],
    steps: [
      "Consulte las versiones por carrera y estado. Pulse Nueva malla para registrar un plan en borrador.",
      "Abra una malla y utilice Datos para editar sus atributos. Agregue asignaturas por semestre o actividades sin semestre.",
      "Edite o quite asignaturas únicamente en borradores. Solo se permite eliminar una malla en borrador.",
      "Nueva versión crea un borrador independiente; las versiones publicadas conservan su composición.",
    ],
  },
  {
    id: "detalle", title: "Composición y versiones de mallas", paths: ["/academico/mallas/:id"],
    steps: [
      "Consulte semestres, créditos y asignaturas; Descargar PDF genera una copia del plan.",
      "En borrador, Datos modifica el encabezado. Agregar al semestre incorpora una asignatura; Editar permite ajustar su ubicación y prerrequisitos.",
      "Quite una asignatura únicamente si no afectará otras dependencias. Publicar fija la composición; Nueva versión crea un nuevo borrador y Archivar conserva el historial.",
    ],
  },
  {
    id: "correlatividades", title: "Prerrequisitos", paths: ["/academico/correlatividades"],
    steps: [
      "Seleccione una malla para consultar las materias y sus requisitos por semestre.",
      "Abra la malla en borrador y edite la materia para agregar o quitar prerrequisitos. Deben pertenecer a semestres anteriores.",
      "Las versiones publicadas no se editan; cree una nueva versión para introducir cambios.",
    ],
  },
  {
    id: "equivalencias", title: "Equivalencias", paths: ["/academico/equivalencias"],
    steps: [
      "Consulte el listado de asignaturas equivalentes.",
      "Pulse Nueva equivalencia, seleccione dos asignaturas distintas y guarde. Puede editar su observación.",
      "La equivalencia es simétrica y no puede repetirse ni vincular una asignatura consigo misma.",
      "Elimine una equivalencia únicamente después de confirmar la operación.",
    ],
  },
  {
    id: "promociones", title: "Versionado y vigencia", paths: ["/academico/promociones"],
    steps: [
      "Consulte la promoción, la versión aplicable, el fin regular y el fin de vigencia.",
      "Nueva promoción vincula una carrera y un año de ingreso a una malla publicada. Indique los años de gracia.",
      "Use Editar para cambiar la malla o los años de gracia, o Eliminar para retirar una promoción confirmada.",
    ],
  },
  {
    id: "reportes", title: "Consultas y reportes", paths: ["/reportes", "/reportes/malla"],
    steps: [
      "Seleccione Malla por carrera para consultar el plan, sus horas y créditos por semestre.",
      "Elija una carrera y una versión; Descargar PDF exporta la consulta.",
      "En Vigencia de promociones consulte los períodos aplicables por carrera y estado. Las consultas no modifican los datos académicos.",
    ],
  },
  {
    id: "vigencia", title: "Reporte de vigencia de promociones", paths: ["/reportes/promociones"],
    steps: [
      "Filtre por carrera y estado para consultar las promociones y su malla asociada.",
      "El fin regular y de vigencia se calculan en el sistema según año de ingreso, duración y gracia.",
      "Descargue el resultado filtrado en CSV. Para modificar una promoción, vaya al módulo Académico > Promociones.",
    ],
  },
  {
    id: "seguridad",
    title: "Seguridad y acceso",
    paths: ["/seguridad"],
    steps: [
      "Desde Seguridad elija Usuarios o Roles y permisos. Las acciones de gestión solo están disponibles para cuentas con los permisos correspondientes.",
      "Usuarios permite consultar cuentas, crear usuarios, editar sus datos y roles, desactivarlos o cambiar su contraseña. Roles y permisos permite consultar y mantener roles y sus permisos.",
      "Las bajas y los cambios de permisos afectan el acceso al sistema. Revise los datos y mensajes antes de confirmar una operación.",
    ],
  },
  {
    id: "usuarios",
    title: "Usuarios",
    paths: ["/seguridad/usuarios"],
    steps: [
      "Consulta: la tabla muestra nombre, correo, roles y estado de cada cuenta. Si hay varias páginas, use los controles de paginación.",
      "Alta: pulse Nuevo usuario e indique correo válido, contraseña de al menos ocho caracteres, nombre, apellido y los roles que correspondan. Guardar crea la cuenta; Cancelar cierra el formulario sin guardarla.",
      "Modificación: pulse Editar en la fila. Puede cambiar nombre, apellido, estado y roles; el correo no se modifica desde este formulario. Revise la selección antes de Guardar.",
      "Baja lógica: edite al usuario y desmarque Activo. Esta versión no elimina físicamente las cuentas desde la pantalla. No puede desactivar su propia cuenta y debe quedar al menos un administrador activo.",
      "Cambiar contraseña abre un formulario para establecer una nueva contraseña. No muestra ni recupera la anterior. Solo confirme esa acción cuando esté autorizada.",
      "Si aparece un mensaje de error, revise el correo, los campos obligatorios, los roles y la conexión. La existencia del botón no implica que una operación haya terminado: compruebe la tabla después de guardar.",
    ],
  },
  {
    id: "roles",
    title: "Roles y permisos",
    paths: ["/seguridad/roles"],
    steps: [
      "Consulta: la tabla muestra rol, descripción, cantidad de permisos, usuarios asignados y estado. La etiqueta sistema identifica roles protegidos.",
      "Alta: pulse Nuevo rol, ingrese nombre y descripción, seleccione los permisos por módulo y revise el estado Activo. Guardar registra el rol; Cancelar descarta el formulario.",
      "Modificación: pulse Editar, ajuste los datos y permisos permitidos y confirme con Guardar. Los permisos son un catálogo del sistema: aquí se asignan a roles, no se crean permisos nuevos.",
      "Eliminación: use Eliminar únicamente en un rol personalizado sin usuarios asignados y confirme el mensaje. Los roles de sistema no se pueden renombrar ni eliminar. El administrador conserva sus permisos y no puede desactivarse.",
      "Si un rol tiene usuarios, revise primero sus asignaciones con el responsable del sistema. No quite permisos ni cambie roles de cuentas existentes solo para realizar una demostración.",
    ],
  },
  {
    id: "academico",
    title: "Estructura académica",
    paths: ["/academico"],
    steps: [
      "Desde Académico abra Facultades o Carreras. Primero se registran las facultades y luego las carreras que pertenecen a ellas.",
      "Cada pantalla muestra sus registros y las acciones habilitadas para su cuenta. Un usuario con permiso de consulta no dispone de las mismas acciones que un administrador.",
      "La baja lógica conserva el registro y lo marca inactivo. La eliminación física, cuando está disponible, está sujeta a relaciones y restricciones del sistema.",
    ],
  },
  {
    id: "facultades",
    title: "Facultades",
    paths: ["/academico/facultades"],
    steps: [
      "Consulta: la tabla presenta código, nombre y estado. Use la paginación cuando existan más registros de los que caben en una página.",
      "Alta: pulse Nueva facultad, complete Código y Nombre y revise Activa. Guardar registra los datos; Cancelar cierra sin guardar.",
      "Modificación: pulse Editar en la facultad correspondiente, ajuste los datos y confirme con Guardar. No se permiten códigos o nombres duplicados.",
      "Baja lógica: en Editar desmarque Activa y guarde. Si está habilitada la eliminación, solo se permite para facultades sin carreras asociadas; confirme únicamente cuando corresponda. La disponibilidad depende de los permisos y del entorno.",
      "Los errores se muestran en el formulario. Corrija los campos o cancele; no repita el guardado si todavía está esperando la respuesta.",
    ],
  },
  {
    id: "carreras",
    title: "Carreras",
    paths: ["/academico/carreras"],
    steps: [
      "Consulta: la tabla muestra código, nombre, facultad, duración en semestres y estado de cada carrera.",
      "Alta: pulse Nueva carrera, seleccione una facultad activa y complete Código y Nombre. Indique duración en semestres y título otorgado cuando corresponda. Revise Activa y pulse Guardar, o Cancelar para salir sin guardar.",
      "Modificación: pulse Editar para cambiar los datos, la facultad, el título, la duración o el estado y revise el resultado después de Guardar.",
      "Baja lógica: desmarque Activa en el formulario de edición. Conserva el registro y sus relaciones.",
      "Eliminación física: pulse Eliminar en la fila y confirme solo si la operación está autorizada. Una carrera con mallas o promociones asociadas no se puede eliminar; puede utilizar la baja lógica.",
      "Si aparece un error, revise los campos, la facultad seleccionada y las relaciones de la carrera. El cierre del formulario con Cancelar no modifica registros.",
    ],
  },
];

export function sectionForPath(pathname: string, authenticated: boolean): ManualSection {
  if (!authenticated) return manual[0];
  return manual.find((section) => section.paths.some((path) =>
    path === pathname || (path.endsWith("/:id") && pathname.startsWith(path.slice(0, -3)) && pathname.split("/").length === path.split("/").length)
  )) ?? manual[0];
}
