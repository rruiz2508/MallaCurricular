import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";
import { manual, sectionForPath } from "./manual";

/** Ayuda independiente de la navegación: conserva el formulario y su foco. */
export default function UserHelp() {
  const { pathname } = useLocation();
  const { session } = useAuth();
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [sectionId, setSectionId] = useState("ingreso");
  const current = manual.find((section) => section.id === sectionId) ?? manual[0];

  function openManual() {
    if (!dialog.current || dialog.current.open) return;
    previousFocus.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setSectionId(sectionForPath(pathname, Boolean(session)).id);
    dialog.current.showModal();
  }

  function closeManual() {
    dialog.current?.close();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "F1") return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) openManual();
    }
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("malla:open-help", openManual);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("malla:open-help", openManual);
    };
  }, [pathname, session]);

  // Cambiar de sección comienza arriba sin desplazar la pantalla de origen.
  useEffect(() => {
    const content = dialog.current?.querySelector<HTMLElement>(".help-body");
    if (content) content.scrollTop = 0;
  }, [sectionId]);

  return (
    <>
      <button type="button" className="btn help-launcher" aria-label="Ayuda F1" onClick={openManual}>
        Ayuda <kbd>F1</kbd>
      </button>
      <dialog
        ref={dialog}
        className="help-dialog"
        aria-labelledby="help-title"
        aria-describedby="help-description"
        onCancel={(event) => { event.preventDefault(); closeManual(); }}
        onClose={() => {
          if (previousFocus.current?.isConnected) previousFocus.current.focus();
        }}
      >
        <header className="help-header">
          <div>
            <h2 id="help-title">Manual de usuario</h2>
            <p id="help-description">Sistema de Gestión de Malla Curricular</p>
          </div>
          <button type="button" className="btn" autoFocus onClick={closeManual}>Cerrar manual</button>
        </header>
        <div className="help-body">
          <p className="muted">Puede consultar la ayuda sin guardar ni descartar el formulario abierto. Para volver, cierre el manual o presione Escape.</p>
          <nav className="help-index" aria-label="Secciones del manual">
            {manual.map((section) => (
              <button
                type="button"
                key={section.id}
                className={`btn${sectionId === section.id ? " primary" : ""}`}
                aria-pressed={sectionId === section.id}
                onClick={() => setSectionId(section.id)}
              >{section.title}</button>
            ))}
          </nav>
          <article aria-live="polite" aria-atomic="true">
            <h3>{current.title}</h3>
            <ol>{current.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </article>
        </div>
      </dialog>
    </>
  );
}
