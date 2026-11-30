import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { useState } from "react";
import UserHelp from "../src/help/UserHelp";

const auth = vi.hoisted(() => ({ session: {} as object | null }));
vi.mock("../src/auth/AuthContext", () => ({ useAuth: () => auth }));

function FormUnderHelp() {
  const [name, setName] = useState("");
  const { pathname } = useLocation();
  return <form onSubmit={(event) => { event.preventDefault(); throw new Error("Unexpected save"); }}>
    <label>Dato sin guardar<input value={name} onChange={(event) => setName(event.target.value)} /></label>
    <output aria-label="Ruta actual">{pathname}</output>
  </form>;
}

beforeEach(() => {
  auth.session = {};
  // jsdom no implementa la top layer. El comportamiento nativo se comprueba en Chrome.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
    this.querySelector<HTMLButtonElement>("button")?.focus();
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});
afterEach(cleanup);

function setup(path: string) {
  render(<MemoryRouter initialEntries={[path]}><FormUnderHelp /><UserHelp /></MemoryRouter>);
}

describe("Ayuda contextual del Sprint 3", () => {
  it.each([
    ["/seguridad/usuarios", "Usuarios"],
    ["/seguridad/roles", "Roles y permisos"],
    ["/academico/facultades", "Facultades"],
    ["/academico/carreras", "Carreras"],
    ["/seguridad", "Seguridad y acceso"],
    ["/academico", "Estructura académica"],
    ["/academico/asignaturas", "Catálogo de asignaturas"],
    ["/academico/mallas", "Mallas curriculares"],
    ["/academico/mallas/example", "Composición y versiones de mallas"],
    ["/academico/correlatividades", "Prerrequisitos"],
    ["/academico/equivalencias", "Equivalencias"],
    ["/academico/promociones", "Versionado y vigencia"],
    ["/reportes/malla", "Consultas y reportes"],
    ["/reportes/promociones", "Reporte de vigencia de promociones"],
  ])("F1 abre la sección correcta desde %s", (path, heading) => {
    setup(path);
    expect(fireEvent.keyDown(window, { key: "F1", cancelable: true })).toBe(false);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: heading })).toBeTruthy();
    expect(screen.getByLabelText("Ruta actual").textContent).toBe(path);
  });

  it("conserva lo escrito y devuelve el foco al cerrar sin guardar ni navegar", () => {
    setup("/academico/carreras");
    const input = screen.getByLabelText("Dato sin guardar") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Borrador local" } });
    input.focus();
    fireEvent.keyDown(input, { key: "F1" });
    fireEvent.click(screen.getByRole("button", { name: "Cerrar manual" }));
    expect(input.value).toBe("Borrador local");
    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByLabelText("Ruta actual").textContent).toBe("/academico/carreras");
  });

  it("Escape cierra solo la ayuda y conserva el formulario", () => {
    setup("/seguridad/usuarios");
    fireEvent.click(screen.getByRole("button", { name: "Ayuda F1" }));
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByLabelText("Dato sin guardar")).toBeTruthy();
  });

  it("mantiene una sola ayuda al repetir F1 y permite consultar otras secciones", () => {
    setup("/seguridad/roles");
    fireEvent.keyDown(window, { key: "F1" });
    fireEvent.keyDown(window, { key: "F1", repeat: true });
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Facultades", exact: true }));
    expect(screen.getByRole("heading", { name: "Facultades", exact: true })).toBeTruthy();
    expect(screen.getByLabelText("Ruta actual").textContent).toBe("/seguridad/roles");
  });

  it("ofrece instrucciones de ingreso sin requerir sesión ni hacer peticiones", () => {
    auth.session = null;
    const fetch = vi.spyOn(globalThis, "fetch");
    setup("/seguridad/usuarios");
    fireEvent.click(screen.getByRole("button", { name: "Ayuda F1" }));
    expect(screen.getByRole("heading", { name: "Ingreso y menú principal" })).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("otras teclas no abren el manual", () => {
    setup("/");
    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("el acceso de ayuda de la cabecera abre el mismo manual sin cambiar de ruta", () => {
    setup("/academico/mallas/example");
    fireEvent(window, new Event("malla:open-help"));
    expect(screen.getByRole("heading", { name: "Composición y versiones de mallas" })).toBeTruthy();
    expect(screen.getByLabelText("Ruta actual").textContent).toBe("/academico/mallas/example");
  });
});
