import fs from "node:fs";
import { manual } from "../src/help/manual.ts";
const markdown = "# Manual de usuario — Sistema de Gestión de Malla Curricular\n\nPresione F1 o el botón Ayuda F1 para abrir la ayuda contextual sin perder los datos que está editando.\n\n" +
  manual.map(section => `## ${section.title}\n\n${section.steps.map((step, i) => `${i + 1}. ${step}`).join("\n\n")}\n`).join("\n");
fs.writeFileSync("../Docs/Manual_de_Usuario.md", markdown);
