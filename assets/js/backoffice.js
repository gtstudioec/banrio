const STORAGE_KEYS = {
  pricing: "banrio.pricing.v2",
  cases: "banrio.cases.v2",
  mailLog: "banrio.mail.log.v2",
  audit: "banrio.audit.log.v2"
};

const fallbackPricing = {
  iva: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 95.25 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 96.35 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 97.15 }
  ],
  isd: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 93.5 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 94.65 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 95.4 }
  ],
  ncd: [
    { label: "Hasta 5.000", min: 0, max: 5000, rate: 94.75 },
    { label: "5.001 a 20.000", min: 5000.01, max: 20000, rate: 95.85 },
    { label: "Mas de 20.000", min: 20000.01, max: 999999999, rate: 96.8 }
  ]
};

const fallbackCases = [
  {
    id: "NC-24041501",
    client: "Exportadora Pacific Trade",
    email: "tesoreria@pacifictrade.ec",
    phone: "0993311221",
    clientType: "pj",
    noteType: "iva",
    amount: 54000,
    offer: 52461,
    status: "En operaciones",
    createdAt: "2026-04-19T11:00:00-05:00",
    updatedAt: "2026-04-20T16:45:00-05:00",
    contractAccepted: true,
    purpose: "Capital de trabajo",
    documentsCount: 12,
    mainIdNumber: "1799999999001",
    openingNote: "Expediente con estados financieros y certificado de existencia legal.",
    kycFields: 32,
    crsFields: 18,
    complianceChecklist: {
      contrato: true,
      kyc: true,
      crs: true,
      documentos: true,
      destino: true,
      identificacion: true
    }
  },
  {
    id: "NC-24041502",
    client: "Andrea Vela",
    email: "andrea.vela@mail.com",
    phone: "0987766554",
    clientType: "pn",
    noteType: "isd",
    amount: 8200,
    offer: 7761.3,
    status: "En revision de cumplimiento",
    createdAt: "2026-04-20T10:22:00-05:00",
    updatedAt: "2026-04-20T15:12:00-05:00",
    contractAccepted: true,
    purpose: "Liquidez, estudios",
    documentsCount: 7,
    mainIdNumber: "0914049572",
    openingNote: "Cliente solicita pago por transferencia en cuenta Banco Guayaquil.",
    kycFields: 24,
    crsFields: 13,
    complianceChecklist: {
      contrato: true,
      kyc: true,
      crs: true,
      documentos: true,
      destino: true,
      identificacion: true
    }
  },
  {
    id: "NC-24041503",
    client: "Carlos Mena",
    email: "cmena@mail.com",
    phone: "0998884443",
    clientType: "pn",
    noteType: "ncd",
    amount: 3000,
    offer: 2842.5,
    status: "Observado",
    createdAt: "2026-04-20T09:14:00-05:00",
    updatedAt: "2026-04-20T13:10:00-05:00",
    contractAccepted: true,
    purpose: "Enfermedad",
    documentsCount: 4,
    mainIdNumber: "0926687852",
    openingNote: "Falta certificar la cuenta bancaria y completar CRS.",
    kycFields: 17,
    crsFields: 7,
    complianceChecklist: {
      contrato: true,
      kyc: true,
      crs: false,
      documentos: false,
      destino: true,
      identificacion: false
    }
  }
];

const documentRulesByClient = {
  pn: [
    "Cedula o documento de identificacion",
    "Papeleta de votacion",
    "Servicio basico",
    "Certificado bancario",
    "Formulario SRI 101 o constancia tributaria",
    "KYC PN y CRS/FATCA PN firmados"
  ],
  pj: [
    "RUC",
    "Nombramiento o poder",
    "Documentos de representantes",
    "Estados financieros",
    "Estatutos y escritura",
    "Accionistas y beneficiarios finales",
    "KYC PJ y CRS/FATCA PJ firmados"
  ]
};

let cases = [];
let selectedCaseId = null;
let currentView = "dashboard";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function money(value) {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD"
  }).format(Number(value || 0));
}

function formatDate(isoString) {
  try {
    return new Intl.DateTimeFormat("es-EC", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(isoString));
  } catch (error) {
    return isoString;
  }
}

function loadCases() {
  const stored = readJson(STORAGE_KEYS.cases, []);
  const merged = [...stored];
  fallbackCases.forEach((sample) => {
    if (!merged.some((item) => item.id === sample.id)) {
      merged.push(sample);
    }
  });
  merged.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  return merged;
}

function getPricing() {
  return readJson(STORAGE_KEYS.pricing, fallbackPricing);
}

function buildMetrics() {
  const total = cases.length;
  const compliance = cases.filter((item) => item.status === "En revision de cumplimiento").length;
  const operations = cases.filter((item) => item.status === "En operaciones").length;
  const observed = cases.filter((item) => item.status === "Observado").length;

  document.querySelector("#total-cases-chip").textContent = String(total);
  document.querySelector("#compliance-cases-chip").textContent = String(compliance);
  document.querySelector("#operations-cases-chip").textContent = String(operations);

  const metrics = [
    { title: "Casos activos", value: total, helper: "Expedientes visibles en la demo" },
    { title: "En cumplimiento", value: compliance, helper: "Esperando aprobacion u observacion" },
    { title: "En operaciones", value: operations, helper: "Listos para negociar o pagar" },
    { title: "Observados", value: observed, helper: "Requieren subsanacion del cliente" }
  ];

  document.querySelector("#dashboard-metrics").innerHTML = metrics.map((metric) => `
    <article class="metric-card">
      <span>${metric.title}</span>
      <strong>${metric.value}</strong>
      <p class="note-text">${metric.helper}</p>
    </article>
  `).join("");
}

function buildDistribution() {
  const states = [...new Set(cases.map((item) => item.status))];
  const container = document.querySelector("#state-distribution");
  container.innerHTML = states.map((state) => {
    const count = cases.filter((item) => item.status === state).length;
    return `
      <div class="distribution-item">
        <span>${state}</span>
        <strong>${count} caso(s)</strong>
      </div>
    `;
  }).join("");
}

function buildAlerts() {
  const alerts = [];
  if (cases.some((item) => item.status === "Observado")) {
    alerts.push("Hay expedientes observados pendientes de subsanacion por parte del cliente.");
  }
  if (cases.some((item) => item.status === "En revision de cumplimiento")) {
    alerts.push("Cumplimiento tiene casos en cola por revisar antes de operaciones.");
  }
  if (cases.some((item) => item.status === "En operaciones")) {
    alerts.push("Operaciones debe confirmar pricing final y evidencia de pago para los casos en curso.");
  }
  if (!alerts.length) {
    alerts.push("No hay alertas criticas en la demo.");
  }
  document.querySelector("#alert-feed").innerHTML = alerts.map((alert) => `<li>${alert}</li>`).join("");
}

function currentSelectedCase() {
  return cases.find((item) => item.id === selectedCaseId) || cases[0] || null;
}

function renderCaseTable() {
  const filter = document.querySelector("#case-filter-state").value;
  const search = document.querySelector("#case-search").value.trim().toLowerCase();
  const rows = cases.filter((item) => {
    const byState = filter === "all" || item.status === filter;
    const bySearch = !search
      || item.client.toLowerCase().includes(search)
      || item.email.toLowerCase().includes(search)
      || item.id.toLowerCase().includes(search);
    return byState && bySearch;
  });

  if (!selectedCaseId && rows[0]) {
    selectedCaseId = rows[0].id;
  }

  document.querySelector("#case-table-body").innerHTML = rows.map((item) => `
    <button class="table-row-shell ${item.id === selectedCaseId ? "is-selected" : ""}" type="button" data-case-id="${item.id}">
      <span>${item.id}</span>
      <span>${item.client}</span>
      <span>${item.status}</span>
      <span>${money(item.amount)}</span>
    </button>
  `).join("");

  document.querySelectorAll("[data-case-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCaseId = button.dataset.caseId;
      renderCaseTable();
      renderCaseDetail();
    });
  });
}

function renderCaseDetail() {
  const item = currentSelectedCase();
  if (!item) {
    document.querySelector("#detail-title").textContent = "Sin casos";
    document.querySelector("#case-detail-body").innerHTML = "<p class='note-text'>No hay expedientes disponibles.</p>";
    return;
  }

  document.querySelector("#detail-title").textContent = `${item.id} · ${item.client}`;
  document.querySelector("#case-detail-body").innerHTML = `
    <div class="review-item">
      <span>Estado</span>
      <strong>${item.status}</strong>
      <div class="badge-line">${formatDate(item.updatedAt)}</div>
    </div>
    <div class="review-item">
      <span>Cliente</span>
      <strong>${item.client}</strong>
      <div class="badge-line">${item.clientType.toUpperCase()} · ${item.noteType.toUpperCase()}</div>
    </div>
    <div class="review-item">
      <span>Datos de contacto</span>
      <strong>${item.email}</strong>
      <div class="badge-line">${item.phone}</div>
    </div>
    <div class="review-item">
      <span>Monto / oferta</span>
      <strong>${money(item.amount)} / ${money(item.offer)}</strong>
      <div class="badge-line">${item.purpose || "Sin destino declarado"}</div>
    </div>
    <div class="review-item">
      <span>Checklist de cumplimiento</span>
      <strong>${Object.entries(item.complianceChecklist || {}).filter(([, value]) => value).length} controles en verde</strong>
      <ul class="feature-list tight-list">
        ${Object.entries(item.complianceChecklist || {}).map(([key, value]) => `<li>${key}: ${value ? "OK" : "Pendiente"}</li>`).join("")}
      </ul>
    </div>
    <div class="review-item">
      <span>Datos complementarios</span>
      <strong>Documentos: ${item.documentsCount} · KYC: ${item.kycFields} · CRS: ${item.crsFields}</strong>
      <p class="note-text">${item.openingNote || "Sin observacion inicial."}</p>
    </div>
  `;
}

function updateCaseStatus(nextStatus) {
  const item = currentSelectedCase();
  if (!item) return;
  cases = cases.map((record) => record.id === item.id ? { ...record, status: nextStatus, updatedAt: new Date().toISOString() } : record);
  writeJson(STORAGE_KEYS.cases, cases);
  renderAll();
  appendAudit(`Caso ${item.id} actualizado a estado "${nextStatus}".`, "backoffice");
}

function appendAudit(message, source) {
  const audit = readJson(STORAGE_KEYS.audit, []);
  audit.unshift({
    id: `AUD-${Date.now()}`,
    source,
    message,
    at: new Date().toISOString()
  });
  writeJson(STORAGE_KEYS.audit, audit.slice(0, 100));
}

function bindCaseActions() {
  document.querySelector("#mark-observed-button").addEventListener("click", () => updateCaseStatus("Observado"));
  document.querySelector("#mark-approved-button").addEventListener("click", () => updateCaseStatus("Aprobado cumplimiento"));
  document.querySelector("#move-operations-button").addEventListener("click", () => updateCaseStatus("En operaciones"));
  document.querySelector("#case-filter-state").addEventListener("change", renderCaseTable);
  document.querySelector("#case-search").addEventListener("input", renderCaseTable);
}

function renderPricingEditor() {
  const pricing = getPricing();
  const container = document.querySelector("#pricing-editor");
  container.innerHTML = Object.entries(pricing).map(([product, rows]) => `
    <article class="pricing-card">
      <p class="card-kicker">${product.toUpperCase()}</p>
      <h3>Rangos comerciales ${product.toUpperCase()}</h3>
      <div class="pricing-table">
        ${rows.map((row, index) => `
          <div class="pricing-editor-row">
            <label>
              Rango
              <input type="text" value="${row.label}" data-price-field="${product}-${index}-label">
            </label>
            <label>
              Minimo
              <input type="number" step="0.01" value="${row.min}" data-price-field="${product}-${index}-min">
            </label>
            <label>
              Maximo
              <input type="number" step="0.01" value="${row.max}" data-price-field="${product}-${index}-max">
            </label>
            <label>
              Tasa %
              <input type="number" step="0.01" value="${row.rate}" data-price-field="${product}-${index}-rate">
            </label>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function savePricing() {
  const pricing = JSON.parse(JSON.stringify(getPricing()));
  Object.keys(pricing).forEach((product) => {
    pricing[product] = pricing[product].map((row, index) => ({
      label: document.querySelector(`[data-price-field="${product}-${index}-label"]`).value,
      min: Number(document.querySelector(`[data-price-field="${product}-${index}-min"]`).value),
      max: Number(document.querySelector(`[data-price-field="${product}-${index}-max"]`).value),
      rate: Number(document.querySelector(`[data-price-field="${product}-${index}-rate"]`).value)
    }));
  });
  writeJson(STORAGE_KEYS.pricing, pricing);
  appendAudit("Parametros comerciales del motor de pricing actualizados desde backoffice.", "backoffice");
}

function bindPricingActions() {
  document.querySelector("#save-pricing-button").addEventListener("click", () => {
    savePricing();
    renderPricingEditor();
  });

  document.querySelector("#reset-pricing-button").addEventListener("click", () => {
    writeJson(STORAGE_KEYS.pricing, fallbackPricing);
    renderPricingEditor();
    appendAudit("Pricing restaurado a parametros base de la demo.", "backoffice");
  });
}

function renderDocumentRules() {
  const container = document.querySelector("#document-rules");
  container.innerHTML = Object.entries(documentRulesByClient).map(([clientType, rules]) => `
    <div class="review-item">
      <span>${clientType.toUpperCase()}</span>
      <strong>${clientType === "pn" ? "Persona natural" : "Persona juridica"}</strong>
      <ul class="feature-list tight-list">
        ${rules.map((rule) => `<li>${rule}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}

function renderMailQueue() {
  const mailLog = readJson(STORAGE_KEYS.mailLog, []);
  const items = mailLog.slice(0, 8);
  document.querySelector("#mail-queue").innerHTML = items.length ? items.map((item) => `
    <div class="mail-item">
      <span>${item.type}</span>
      <strong>${item.subject}</strong>
      <p class="note-text">Para: ${item.to}</p>
      <p class="note-text">${formatDate(item.at)}</p>
    </div>
  `).join("") : "<p class='note-text'>No hay correos registrados todavia.</p>";
}

function renderAudit() {
  const audit = readJson(STORAGE_KEYS.audit, []);
  document.querySelector("#audit-feed").innerHTML = audit.slice(0, 12).map((entry) => `
    <li>${entry.message}<br><span class="text-muted">${entry.source} · ${formatDate(entry.at)}</span></li>
  `).join("");
}

function renderStateFlow() {
  const flow = [
    "Cotizado",
    "Oferta aceptada",
    "En revision de cumplimiento",
    "Observado",
    "Aprobado cumplimiento",
    "En operaciones",
    "Pagado"
  ];
  document.querySelector("#state-flow-feed").innerHTML = flow.map((item) => `<li>${item}</li>`).join("");
}

function setView(view) {
  currentView = view;
  document.querySelectorAll(".stage-panel").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.view === view));
  document.querySelectorAll(".menu-link").forEach((button) => button.classList.toggle("is-current", button.dataset.view === view));
}

function bindMenu() {
  document.querySelectorAll(".menu-link").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
}

function renderAll() {
  cases = loadCases();
  if (!selectedCaseId && cases[0]) {
    selectedCaseId = cases[0].id;
  }
  buildMetrics();
  buildDistribution();
  buildAlerts();
  renderCaseTable();
  renderCaseDetail();
  renderPricingEditor();
  renderDocumentRules();
  renderMailQueue();
  renderAudit();
  renderStateFlow();
}

function initBackoffice() {
  bindMenu();
  bindCaseActions();
  bindPricingActions();
  renderAll();
  setView("dashboard");
}

initBackoffice();
