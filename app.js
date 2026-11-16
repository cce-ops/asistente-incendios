/* =========================================================================
   app.js — Interfaz
   ========================================================================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

/* ---------- Tabs ---------- */
$$(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    $$(".panel").forEach(p => p.classList.remove("active"));
    $("#" + btn.dataset.tab).classList.add("active");
  });
});

/* ---------- Helpers de render ---------- */
function kv(pares) {
  return `<dl class="kv">${pares.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
}
function ul(items) {
  return `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
}
function seccion(titulo, contenido) {
  return `<h3>${titulo}</h3>${contenido}`;
}

/* =========================================================================
   Clasificador RSCIEI
   ========================================================================= */
const form = $("#formRsciei");
const res = $("#resRsciei");

$("#ambito").addEventListener("change", () => {
  $("#avisoExistente").classList.toggle("hidden", $("#ambito").value !== "existente");
});

$("#actividad").addEventListener("change", () => {
  $("#bloqueMixto").classList.toggle("hidden", $("#actividad").value !== "mixto");
});

$("#btnReset").addEventListener("click", () => {
  form.reset();
  $("#bloqueMixto").classList.add("hidden");
  $("#avisoExistente").classList.add("hidden");
  res.innerHTML = `<p class="hint">Rellena los datos y pulsa <strong>Calcular exigencias</strong>.</p>`;
});

$("#btnCalc").addEventListener("click", () => {
  const d = {
    ambito: $("#ambito").value,
    config: $("#config").value,
    planta: $("#planta").value,
    superficie: $("#superficie").value,
    qs: $("#qs").value,
    actividad: $("#actividad").value,
    sFab: $("#sFab").value,
    sAlm: $("#sAlm").value,
    fachadaPct: $("#fachadaPct").value,
    fachadaM: $("#fachadaM").value,
    alturaEvac: $("#alturaEvac").value,
    rociadores: $("#rociadores").checked,
    humedad: $("#humos").checked,
    recintoPropio: $("#recintoPropio").checked,
    segundaPlanta: $("#segundaPlanta").checked
  };

  if (!d.config) { res.innerHTML = `<p class="aviso">Selecciona la configuración del edificio.</p>`; return; }
  if (d.qs === "") { res.innerHTML = `<p class="aviso">Introduce la densidad de carga de fuego Q<sub>s</sub>.</p>`; return; }
  if (d.superficie === "") { res.innerHTML = `<p class="aviso">Introduce la superficie del sector o área.</p>`; return; }

  const r = rscieiCalc(d);
  if (r.error) { res.innerHTML = `<p class="aviso">${r.error}</p>`; return; }

  const badgeCls = r.nivel.toLowerCase();
  let html = `<span class="badge ${badgeCls}">${r.label}</span>`;
  html += `<h3>${r.label} · ${r.configTxt}</h3>`;
  html += kv([
    ["Nivel de riesgo intrínseco", `${r.nivel} · subnivel ${r.sub}`],
    ["Superficie considerada", `${fmt(d.superficie)} m²`],
    ["Qs aportada", `${fmt(d.qs)} MJ/m²`]
  ]);

  if (r.exclusion) {
    html += `<p class="aviso">Excepción del art. 5.2: no se exige el cumplimiento íntegro del reglamento, solo art. 12, extintores y alumbrado de emergencia, más memoria técnica.</p>`;
  }

  const supTxt = /No admitido|Sin límite|—/.test(r.supMax.valor)
    ? r.supMax.valor
    : `${r.supMax.valor} m²`;
  html += seccion("Superficie máxima del sector", kv([["Máximo admisible", supTxt]]) + `<div class="notas">${ul(r.supMax.notas)}</div>`);

  html += seccion("Ubicación", ul(r.ubicacion));
  html += seccion("Requisitos constructivos", kv(r.constructivo));
  html += seccion("Evacuación", kv(r.evacuacion));
  html += seccion("Dotaciones de protección contra incendios", kv(r.proteccion));
  html += seccion("Documentación mínima", ul(r.documentacion));
  html += seccion("Referencias", ul(r.referencias));

  res.innerHTML = html;
});

/* =========================================================================
   Clasificador CTE DB-SI
   ========================================================================= */
const usoSel = $("#cteUso");
CTE_USOS.forEach(u => {
  const o = document.createElement("option");
  o.value = u.id;
  o.textContent = u.nombre;
  usoSel.appendChild(o);
});

function refrescarDensidad() {
  const u = CTE_USOS.find(x => x.id === usoSel.value);
  $("#cteOcupCalc").textContent = "Densidad del uso: " + (u ? u.densTxt : "—");
}
usoSel.addEventListener("change", refrescarDensidad);
refrescarDensidad();

$("#btnResetCte").addEventListener("click", () => {
  $("#formCte").reset();
  refrescarDensidad();
  $("#resCte").innerHTML = `<p class="hint">Rellena los datos y pulsa <strong>Calcular</strong>.</p>`;
});

$("#btnCalcCte").addEventListener("click", () => {
  const d = {
    uso: $("#cteUso").value,
    superficie: $("#cteSuperficie").value,
    altura: $("#cteAltura").value,
    ocupacion: $("#cteOcupacion").value,
    recorrido: $("#cteRecorrido").value,
    rociadores: $("#cteRociadores").checked,
    hospital: $("#cteHospital").checked
  };
  if (!d.uso) { $("#resCte").innerHTML = `<p class="aviso">Selecciona el uso principal.</p>`; return; }
  if (d.superficie === "") { $("#resCte").innerHTML = `<p class="aviso">Introduce la superficie útil.</p>`; return; }

  const r = cteCalc(d);
  if (r.error) { $("#resCte").innerHTML = `<p class="aviso">${r.error}</p>`; return; }

  let html = `<span class="badge">${r.uso.nombre}</span>`;
  html += `<h3>${r.uso.nombre}</h3>`;
  html += kv([
    ["Umbral de aplicación", r.uso.umbral],
    ["Ocupación calculada", r.ocupacion !== null ? `${fmt(r.ocupacion)} personas` : "No calculable con el uso seleccionado"]
  ]);
  html += seccion("Sectorización", r.sector);
  html += seccion("Evacuación", kv([
    ["Número de salidas", r.salidas],
    ["Recorridos máximos", r.recorrido]
  ]));
  html += seccion("Dimensionado de los medios de evacuación", kv(r.dimensionado));
  if (r.notas.length) html += seccion("Notas", ul(r.notas));
  html += seccion("Documentación a justificar", ul(r.checklist));

  $("#resCte").innerHTML = html;
});

/* =========================================================================
   Explorador de tablas
   ========================================================================= */
function tablaHTML(t) {
  const th = t.cab.map(c => `<th>${c}</th>`).join("");
  const filas = t.filas.map(f => `<tr>${f.map(c => `<td>${c}</td>`).join("")}</tr>`).join("");
  return `<details>
    <summary>${t.titulo}</summary>
    <div class="small" style="color:var(--muted);margin:4px 0 8px">${t.norma}</div>
    <div class="tabla-wrap">
      <table class="tabla">
        <caption>${t.titulo}</caption>
        <thead><tr>${th}</tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>
    ${t.notas && t.notas.length ? `<div class="notas"><strong>Notas:</strong>${ul(t.notas)}</div>` : ""}
  </details>`;
}

function renderTablas() {
  const q = ($("#filtroTabla").value || "").toLowerCase().trim();
  const lista = TABLAS.filter(t => {
    if (!q) return true;
    return (t.titulo + " " + t.norma + " " + t.id).toLowerCase().includes(q);
  });
  $("#listaTablas").innerHTML = lista.length
    ? lista.map(tablaHTML).join("")
    : `<p class="hint">Sin resultados.</p>`;
}
$("#filtroTabla").addEventListener("input", renderTablas);
renderTablas();

/* =========================================================================
   Checklist de documentación
   ========================================================================= */
function renderChecklist() {
  $("#checklist").innerHTML = DOC_GRUPOS.map(g => `
    <div class="grupo">
      <h3>${g.grupo}</h3>
      ${g.items.map((it, i) => `
        <label><input type="checkbox" data-doc="${g.grupo}|${i}"><span>${it}</span></label>
      `).join("")}
    </div>
  `).join("");
}
$("#btnResetChecks").addEventListener("click", () => {
  $$("#checklist input[type=checkbox]").forEach(c => c.checked = false);
});
$("#btnImprimir").addEventListener("click", () => window.print());
renderChecklist();

/* =========================================================================
   Normativa
   ========================================================================= */
$("#listaNormas").innerHTML = NORMAS.map(n => `<li><a href="${n.u}" target="_blank" rel="noopener">${n.t}</a></li>`).join("");