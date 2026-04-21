const pricingTable = {
  iva: [
    { max: 5000, rate: 0.9525 },
    { max: 20000, rate: 0.9635 },
    { max: Infinity, rate: 0.9715 }
  ],
  isd: [
    { max: 5000, rate: 0.935 },
    { max: 20000, rate: 0.9465 },
    { max: Infinity, rate: 0.954 }
  ],
  ncd: [
    { max: 5000, rate: 0.9475 },
    { max: 20000, rate: 0.9585 },
    { max: Infinity, rate: 0.968 }
  ]
};

const clientLabels = {
  pn: "Persona natural",
  pj: "Persona jurídica"
};

const noteLabels = {
  iva: "Nota de crédito IVA",
  isd: "Nota de crédito ISD",
  ncd: "Nota de crédito desmaterializada"
};

const appState = {
  fullName: "",
  email: "",
  phone: "",
  noteType: "iva",
  amount: 0,
  receive: 0,
  clientType: "pn",
  currentStep: 0
};

const quoteForm = document.querySelector("#quote-form");
const acceptOfferButton = document.querySelector("#accept-offer");
const declineOfferButton = document.querySelector("#decline-offer");

const resultAmount = document.querySelector("#resultAmount");
const resultRate = document.querySelector("#resultRate");
const resultReceive = document.querySelector("#resultReceive");

const summaryName = document.querySelector("#summaryName");
const summaryEmail = document.querySelector("#summaryEmail");
const summaryPhone = document.querySelector("#summaryPhone");
const summaryNoteType = document.querySelector("#summaryNoteType");
const summaryAmount = document.querySelector("#summaryAmount");
const summaryOffer = document.querySelector("#summaryOffer");

const wizardSteps = [...document.querySelectorAll(".wizard-step")];
const wizardPanels = [...document.querySelectorAll(".wizard-panel")];
const prevStepButton = document.querySelector("#prev-step");
const nextStepButton = document.querySelector("#next-step");
const clientTypeInputs = [...document.querySelectorAll('input[name="clientType"]')];
const typeOptions = [...document.querySelectorAll(".type-option")];

function formatMoney(value) {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD"
  }).format(value || 0);
}

function formatRate(value) {
  return `${(value * 100).toFixed(2)}%`;
}

function getRate(noteType, amount) {
  const ranges = pricingTable[noteType];
  return ranges.find((range) => amount <= range.max)?.rate ?? 0;
}

function renderQuote(rate, amount) {
  const receive = amount * rate;

  appState.amount = amount;
  appState.receive = receive;

  resultAmount.textContent = formatMoney(amount);
  resultRate.textContent = formatRate(rate);
  resultReceive.textContent = formatMoney(receive);

  summaryAmount.textContent = formatMoney(amount);
  summaryOffer.textContent = formatMoney(receive);

  acceptOfferButton.disabled = false;
  declineOfferButton.disabled = false;
}

function updateSummary() {
  summaryName.textContent = appState.fullName || "Pendiente";
  summaryEmail.textContent = appState.email || "Pendiente";
  summaryPhone.textContent = appState.phone || "Pendiente";
  summaryNoteType.textContent = noteLabels[appState.noteType] || "Pendiente";
  summaryAmount.textContent = formatMoney(appState.amount);
  summaryOffer.textContent = formatMoney(appState.receive);
}

function showStep(stepIndex) {
  appState.currentStep = stepIndex;

  wizardPanels.forEach((panel, index) => {
    panel.classList.toggle("is-visible", index === stepIndex);
  });

  wizardSteps.forEach((step, index) => {
    step.classList.toggle("is-current", index === stepIndex);
  });

  prevStepButton.disabled = stepIndex === 0;
  nextStepButton.textContent = stepIndex === wizardPanels.length - 1 ? "Volver al inicio" : "Siguiente";
}

function renderClientType(clientType) {
  appState.clientType = clientType;

  typeOptions.forEach((option) => {
    option.classList.toggle("active", option.dataset.clientChoice === clientType);
  });

  document.querySelectorAll("[data-client-panel]").forEach((panel) => {
    panel.classList.toggle("is-visible", panel.dataset.clientPanel === clientType);
  });
}

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.querySelector("#fullName").value.trim();
  const email = document.querySelector("#email").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const noteType = document.querySelector("#noteType").value;
  const amount = Number.parseFloat(document.querySelector("#amount").value);

  const rate = getRate(noteType, amount);

  appState.fullName = fullName;
  appState.email = email;
  appState.phone = phone;
  appState.noteType = noteType;

  renderQuote(rate, amount);
  updateSummary();
});

acceptOfferButton?.addEventListener("click", () => {
  document.querySelector("#expediente")?.scrollIntoView({ behavior: "smooth", block: "start" });
  showStep(0);
});

declineOfferButton?.addEventListener("click", () => {
  acceptOfferButton.disabled = true;
  declineOfferButton.disabled = true;
  resultReceive.textContent = "Solicitud pausada";
});

wizardSteps.forEach((stepButton) => {
  stepButton.addEventListener("click", () => {
    showStep(Number(stepButton.dataset.stepTarget));
  });
});

prevStepButton?.addEventListener("click", () => {
  if (appState.currentStep > 0) {
    showStep(appState.currentStep - 1);
  }
});

nextStepButton?.addEventListener("click", () => {
  if (appState.currentStep < wizardPanels.length - 1) {
    showStep(appState.currentStep + 1);
    return;
  }

  showStep(0);
  document.querySelector("#inicio")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

clientTypeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    renderClientType(input.value);
  });
});

renderClientType(appState.clientType);
showStep(0);
updateSummary();
