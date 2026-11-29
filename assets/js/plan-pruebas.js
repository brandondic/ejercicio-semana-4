document.addEventListener("DOMContentLoaded", async () => {
  const isInPages = window.location.pathname.includes("/pages/");
  const dataPath = isInPages ? "../test-data/plan-pruebas-web.json" : "test-data/plan-pruebas-web.json";

  const cell = (text, extra = "") => `<td class="px-3 py-2 align-top ${extra}">${text}</td>`;
  const headerRow = (labels) =>
    `<tr>${labels.map((label) => `<th class="px-3 py-3 text-left">${label}</th>`).join("")}</tr>`;
  const fill = (id, html) => {
    const element = document.getElementById(id);
    if (element) element.innerHTML = html;
  };
  const list = (items) => items.map((item) => `<li>${item}</li>`).join("");

  try {
    const response = await fetch(dataPath);
    const plan = await response.json();

    fill("plan-objetivo", plan.objetivo);
    fill("plan-incluye", list(plan.alcance.incluye));
    fill("plan-excluye", list(plan.alcance.excluye));
    fill("plan-entrada", list(plan.criteriosEntrada));
    fill("plan-salida", list(plan.criteriosSalida));
    fill("plan-entregables", list(plan.entregables));

    fill("plan-tipos", plan.tiposPrueba.map((t) => `
      <div class="rounded-xl border border-slate-200 bg-white p-5"><h3 class="font-semibold mb-2">${t.tipo}</h3><p class="text-slate-600 text-sm">${t.descripcion}</p></div>`).join(""));

    fill("plan-herramientas", plan.herramientas.map((h) =>
      `<tr>${cell(h.herramienta, "font-semibold")}${cell(h.uso)}</tr>`).join(""));

    fill("plan-referencias", list(plan.referencias));

    fill("plan-roles", `<thead>${headerRow(["Rol", "Responsabilidad"])}</thead><tbody class="divide-y divide-slate-200">${
      plan.roles.map((r) => `<tr>${cell(r.rol, "font-semibold")}${cell(r.responsabilidad)}</tr>`).join("")
    }</tbody>`);

    fill("plan-cronograma", `<thead>${headerRow(["Fase", "Duración"])}</thead><tbody class="divide-y divide-slate-200">${
      plan.cronograma.map((c) => `<tr>${cell(c.fase, "font-semibold")}${cell(c.duracion)}</tr>`).join("")
    }</tbody>`);

    fill("plan-riesgos", `<thead>${headerRow(["Riesgo", "Mitigación"])}</thead><tbody class="divide-y divide-slate-200">${
      plan.riesgos.map((r) => `<tr>${cell(r.riesgo)}${cell(r.mitigacion)}</tr>`).join("")
    }</tbody>`);

    const casosHtml = plan.casos.map((c) => `
      <tr>
        ${cell(c.id, "font-semibold")}${cell(c.modulo)}${cell(c.tipo)}${cell(c.rol || "Todos los roles")}${cell(c.titulo)}
        ${cell(c.pasos)}${cell(c.resultadoEsperado)}${cell(c.prioridad)}
      </tr>`).join("");
    fill("plan-casos", `<thead>${headerRow(["ID", "Módulo", "Tipo", "Rol", "Caso", "Pasos", "Resultado esperado", "Prioridad"])}</thead>
      <tbody class="divide-y divide-slate-200">${casosHtml}</tbody>`);

    setupExport(plan);
  } catch (error) {
    fill("plan-casos", `<tbody><tr><td class="px-3 py-2">No se pudo cargar el plan: ${error.message}</td></tr></tbody>`);
  }

  function setupExport(plan) {
    const download = (content, fileName, type) => {
      const url = URL.createObjectURL(new Blob([content], { type }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      URL.revokeObjectURL(url);
    };

    const escapeCsv = (value) => `"${String(value ?? "Todos los roles").replace(/"/g, '""')}"`;
    const fields = ["id", "modulo", "tipo", "rol", "titulo", "pasos", "resultadoEsperado", "prioridad"];

    document.getElementById("exportar-csv")?.addEventListener("click", () => {
      const rows = [fields.join(","), ...plan.casos.map((c) => fields.map((f) => escapeCsv(c[f])).join(","))];
      download(rows.join("\n"), "casos-prueba-web.csv", "text/csv;charset=utf-8");
    });

    document.getElementById("exportar-json")?.addEventListener("click", () => {
      download(JSON.stringify(plan.casos, null, 2), "casos-prueba-web.json", "application/json");
    });

    document.getElementById("exportar-word")?.addEventListener("click", async () => {
      const blob = await generarDocumentoWord(plan);
      download(blob, "plan-pruebas-web.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    });
  }
});
