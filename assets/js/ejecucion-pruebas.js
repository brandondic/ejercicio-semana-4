document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.getElementById("tabla-casos");
  if (!tbody) return;

  const isInPages = window.location.pathname.includes("/pages/");
  const dataPath = isInPages ? "../test-data/casos-prueba.json" : "test-data/casos-prueba.json";

  // Los casos de seguridad incluyen texto como <script>, por eso todo se escapa antes de insertarlo.
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const badge = (text, classes) =>
    `<span class="inline-block rounded-full ${classes} px-2 py-1 text-xs font-semibold">${esc(text)}</span>`;

  const prioridadBadge = (prioridad) =>
    badge(prioridad, { Alta: "bg-red-100 text-red-800", Media: "bg-amber-100 text-amber-800" }[prioridad] || "bg-slate-100 text-slate-700");

  const estadoBadge = (estado) =>
    badge(estado, estado === "Aprobado" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800");

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  try {
    const response = await fetch(dataPath);
    const { resumen, requisitos = [], casos, casosPropuestos = [] } = await response.json();

    setText("resumen-casos", resumen.casos);
    setText("resumen-aprobados", resumen.aprobados);
    setText("resumen-fallidos", resumen.fallidos);
    setText("resumen-aserciones", resumen.aserciones);

    tbody.innerHTML = casos
      .map((caso) => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-semibold">${esc(caso.id)}</td>
          <td class="px-3 py-2">${esc(caso.carpeta)}</td>
          <td class="px-3 py-2">${esc(caso.rol)}</td>
          <td class="px-3 py-2">${esc(caso.casoPrueba)}</td>
          <td class="px-3 py-2"><code>${esc(caso.metodoEndpoint)}</code></td>
          <td class="px-3 py-2">${esc(caso.resultadoEsperado)}</td>
          <td class="px-3 py-2">${esc(caso.requisito)}</td>
          <td class="px-3 py-2">${prioridadBadge(caso.prioridad)}</td>
          <td class="px-3 py-2">${estadoBadge(caso.estado)}</td>
        </tr>`)
      .join("");

    const propuestos = document.getElementById("tabla-propuestos");
    if (propuestos) {
      propuestos.innerHTML = casosPropuestos
        .map((caso) => `
          <tr class="hover:bg-slate-50 align-top">
            <td class="px-3 py-2 font-semibold">${esc(caso.id)}</td>
            <td class="px-3 py-2">${esc(caso.categoria)}</td>
            <td class="px-3 py-2">${esc(caso.casoPrueba)}</td>
            <td class="px-3 py-2">${esc(caso.precondicion)}</td>
            <td class="px-3 py-2">${esc(caso.pasos)}</td>
            <td class="px-3 py-2">${esc(caso.resultadoEsperado)}</td>
            <td class="px-3 py-2">${esc(caso.requisito)}</td>
            <td class="px-3 py-2">${prioridadBadge(caso.prioridad)}</td>
            <td class="px-3 py-2">${estadoBadge(caso.estado)}</td>
          </tr>`)
        .join("");
    }

    const cobertura = document.getElementById("tabla-cobertura");
    if (cobertura) {
      const ids = (lista, requisito) => lista.filter((c) => c.requisito === requisito).map((c) => c.id);
      const rango = (lista) => (lista.length ? `${lista.length}: ${lista.join(", ")}` : "—");

      cobertura.innerHTML = requisitos
        .map((req) => `
          <tr class="hover:bg-slate-50 align-top">
            <td class="px-3 py-2 font-semibold">${esc(req.id)}</td>
            <td class="px-3 py-2">${esc(req.nombre)}</td>
            <td class="px-3 py-2">${esc(rango(ids(casos, req.id)))}</td>
            <td class="px-3 py-2">${esc(rango(ids(casosPropuestos, req.id)))}</td>
          </tr>`)
        .join("");
    }
  } catch (error) {
    tbody.innerHTML = `<tr><td colspan="9" class="px-3 py-2">No se pudieron cargar los casos: ${esc(error.message)}</td></tr>`;
  }
});
