import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ReporteVigencia from "../src/pages/ReporteVigencia";

const fixtures = [
  { id: "1", carrera_id: "a", carrera_codigo: "A", carrera: "Administración", anio: 2023, malla_version: 1, malla_nombre: "Plan A", anio_fin_regular: 2027, anio_fin_vigencia: 2030, anios_gracia: 3, vigente: true },
  { id: "2", carrera_id: "b", carrera_codigo: "B", carrera: "Contabilidad", anio: 2010, malla_version: 1, malla_nombre: "Plan B", anio_fin_regular: 2014, anio_fin_vigencia: 2017, anios_gracia: 3, vigente: false },
];
const auth = vi.hoisted(() => ({ can: vi.fn(() => true) }));
vi.mock("../src/auth/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("../src/lib/useLoad", () => ({ useLoad: () => ({ data: fixtures, loading: false, error: null }) }));
afterEach(() => { cleanup(); auth.can.mockReturnValue(true); vi.unstubAllGlobals(); });

describe("Reporte de vigencia", () => {
  it("filtra por los dos estados y por carrera", () => {
    render(<MemoryRouter><ReporteVigencia /></MemoryRouter>);
    expect(screen.getByText("Plan A", { exact: false })).toBeTruthy();
    expect(screen.getByText("Plan B", { exact: false })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Estado"), { target: { value: "vigente" } });
    expect(screen.getByText("Plan A", { exact: false })).toBeTruthy();
    expect(screen.queryByText("Plan B", { exact: false })).toBeNull();
    fireEvent.change(screen.getByLabelText("Estado"), { target: { value: "vencida" } });
    expect(screen.getByText("Plan B", { exact: false })).toBeTruthy();
    expect(screen.queryByText("Plan A", { exact: false })).toBeNull();
    fireEvent.change(screen.getByLabelText("Carrera"), { target: { value: "a" } });
    expect(screen.getByText("No hay promociones para los filtros seleccionados.")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Descargar CSV" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("exporta solamente las promociones filtradas", async () => {
    const create = vi.fn((_blob: Blob) => "blob:qa");
    vi.stubGlobal("URL", class extends URL { static createObjectURL = create; static revokeObjectURL = vi.fn(); });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<MemoryRouter><ReporteVigencia /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Estado"), { target: { value: "vigente" } });
    fireEvent.click(screen.getByRole("button", { name: "Descargar CSV" }));
    expect(create).toHaveBeenCalledTimes(1);
    const [blob] = create.mock.calls[0];
    const content = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsText(blob);
    });
    expect(content).toContain("Plan A");
    expect(content).not.toContain("Plan B");
  });

  it("oculta información a quien no tiene permiso", () => {
    auth.can.mockReturnValue(false);
    render(<MemoryRouter><ReporteVigencia /></MemoryRouter>);
    expect(screen.getByRole("alert").textContent).toContain("No tenés permiso");
    expect(screen.queryByRole("table")).toBeNull();
  });
});
