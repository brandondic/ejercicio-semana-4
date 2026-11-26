document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.getElementById("tabla-casos");
  if (!tbody) return;

  const isInPages = window.location.pathname.includes("/pages/");
  const dataPath = isInPages ? "../test-data/casos-prueba.json" : "test-data/casos-prueba.json";

  try {
    const response = await fetch(dataPath);
    const { casos } = await response.json();

    tbody.innerHTML = casos
      .map((caso) => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-semibold">${caso.id}</td>
          <td class="px-3 py-2">${caso.carpeta}</td>
          <td class="px-3 py-2">${caso.rol}</td>
          <td class="px-3 py-2">${caso.casoPrueba}</td>
          <td class="px-3 py-2"><code>${caso.metodoEndpoint}</code></td>
          <td class="px-3 py-2">${caso.resultadoEsperado}</td>
          <td class="px-3 py-2"><span class="inline-block rounded-full bg-emerald-100 text-emerald-800 px-2 py-1 text-xs font-semibold">${caso.estado}</span></td>
        </tr>`)
      .join("");
  } catch (error) {
    tbody.innerHTML = `<tr><td colspan="7" class="px-3 py-2">No se pudieron cargar los casos: ${error.message}</td></tr>`;
  }
});
