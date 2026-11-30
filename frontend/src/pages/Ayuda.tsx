/** Manual de página completa; F1 abre las mismas secciones sin abandonar el formulario. */
import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { manual, sectionForPath } from "../help/manual";

export default function Ayuda() {
  const [params] = useSearchParams();
  const requestedPath = params.get("desde") ?? "/";
  const desde = requestedPath.startsWith("/") && !requestedPath.startsWith("//") && !requestedPath.includes("\\") ? requestedPath : "/";
  const activa = sectionForPath(desde, true).id;

  useEffect(() => {
    document.getElementById(`ayuda-${activa}`)?.scrollIntoView({ block: "start" });
  }, [activa]);

  return <>
    <div className="page-head"><h1>Manual de usuario</h1><Link className="btn" to={desde}>Volver</Link></div>
    <p className="muted">Presione F1 en cualquier pantalla para consultar el manual sin abandonar su trabajo.</p>
    {manual.map((s) => <section key={s.id} id={`ayuda-${s.id}`} className="card" style={{ marginBottom: 16, padding: 20, borderColor: s.id === activa ? "var(--primary)" : undefined }}>
      <h2>{s.title}</h2>
      <ol>{s.steps.map((step) => <li key={step}>{step}</li>)}</ol>
    </section>)}
  </>;
}
