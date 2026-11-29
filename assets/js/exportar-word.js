const BRAND = "1E40AF";
const BRAND_LIGHT = "EEF6FF";
const TEXT = "1E293B";
const MUTED = "475569";

function generarDocumentoWord(plan) {
  const {
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
    WidthType, ShadingType, HeadingLevel, Footer, PageNumber, AlignmentType,
  } = docx;

  const run = (text, opts = {}) => new TextRun({
    text: String(text ?? ""),
    bold: opts.bold,
    color: opts.color ?? TEXT,
    size: opts.size ?? 21,
  });

  const paragraph = (text, opts = {}) => new Paragraph({
    children: [run(text, opts)],
    spacing: { after: opts.after ?? 120 },
  });

  const heading = (text) => new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [run(text, { bold: true, color: BRAND, size: 28 })],
    spacing: { before: 300, after: 120 },
  });

  const bullets = (items) => items.map((item) => new Paragraph({
    children: [run(item)],
    bullet: { level: 0 },
    spacing: { after: 60 },
  }));

  const cell = (text, opts = {}) => new TableCell({
    shading: opts.fill ? { type: ShadingType.CLEAR, color: "auto", fill: opts.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 90, right: 90 },
    children: [new Paragraph({ children: [run(text, { bold: opts.bold, color: opts.color, size: opts.size })] })],
  });

  const table = (headers, rows, size = 19) => new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h) => cell(h, { bold: true, color: "FFFFFF", fill: BRAND, size })),
      }),
      ...rows.map((cells, index) => new TableRow({
        children: cells.map((value, col) => cell(value, {
          bold: col === 0,
          fill: index % 2 === 1 ? BRAND_LIGHT : undefined,
          size,
        })),
      })),
    ],
  });

  const cover = [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({
        children: [new TableCell({
          shading: { type: ShadingType.CLEAR, color: "auto", fill: BRAND },
          margins: { top: 300, bottom: 300, left: 360, right: 360 },
          children: [
            new Paragraph({ children: [run("PROGRAMA EUREKA 2026 · QA AUTOMATIZADOR", { color: "BFDBFE", size: 20 })] }),
            new Paragraph({ children: [run(plan.titulo, { bold: true, color: "FFFFFF", size: 48 })] }),
          ],
        })],
      })],
    }),
    new Paragraph({ children: [], spacing: { after: 160 } }),
    table(["Dato", "Valor"], [
      ["Proyecto", "Aplicación web (Semana 4)"],
      ["Ambiente", "Pruebas (desplegado por URL)"],
      ["Versión", plan.version],
      ["Responsable", "Brandon Inostroza"],
      ["Fecha", "Noviembre 2026"],
    ]),
  ];

  const body = [
    ...cover,
    heading("1. Objetivo"),
    paragraph(plan.objetivo),
    heading("2. Alcance"),
    paragraph("Incluye", { bold: true, after: 60 }),
    ...bullets(plan.alcance.incluye),
    paragraph("Excluye", { bold: true, after: 60 }),
    ...bullets(plan.alcance.excluye),
    heading("3. Criterios de entrada y salida"),
    paragraph("Entrada", { bold: true, after: 60 }),
    ...bullets(plan.criteriosEntrada),
    paragraph("Salida", { bold: true, after: 60 }),
    ...bullets(plan.criteriosSalida),
    heading("4. Estrategia: tipos de prueba"),
    table(["Tipo", "Descripción"], plan.tiposPrueba.map((t) => [t.tipo, t.descripcion])),
    heading("5. Roles y responsabilidades"),
    table(["Rol", "Responsabilidad"], plan.roles.map((r) => [r.rol, r.responsabilidad])),
    heading("6. Cronograma"),
    table(["Fase", "Duración"], plan.cronograma.map((c) => [c.fase, c.duracion])),
    heading("7. Entregables"),
    ...bullets(plan.entregables),
    heading("8. Riesgos y mitigación"),
    table(["Riesgo", "Mitigación"], plan.riesgos.map((r) => [r.riesgo, r.mitigacion])),
    heading("9. Casos de prueba web"),
    table(
      ["ID", "Módulo · Tipo", "Rol", "Caso", "Pasos", "Resultado esperado", "Prioridad"],
      plan.casos.map((c) => [c.id, `${c.modulo} · ${c.tipo}`, c.rol || "Todos los roles", c.titulo, c.pasos, c.resultadoEsperado, c.prioridad]),
      16,
    ),
    heading("10. Herramientas"),
    table(["Herramienta", "Uso"], plan.herramientas.map((h) => [h.herramienta, h.uso])),
    heading("11. Referencias"),
    ...bullets(plan.referencias),
  ];

  const footer = new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        run("Plan de pruebas web · QA Semana 4 · Página ", { color: MUTED, size: 17 }),
        new TextRun({ children: [PageNumber.CURRENT], color: MUTED, size: 17 }),
      ],
    })],
  });

  const doc = new Document({
    creator: "Brandon Inostroza",
    title: plan.titulo,
    styles: { default: { document: { run: { font: "Calibri", size: 21, color: TEXT } } } },
    sections: [{
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
        },
      },
      footers: { default: footer },
      children: body,
    }],
  });

  return Packer.toBlob(doc);
}
