const services = [];

const form = document.getElementById("serviceForm");
const clientNameInput = document.getElementById("clientName");
const serviceTypeInput = document.getElementById("serviceType");
const baseCostInput = document.getElementById("baseCost");
const urgencyChargeInput = document.getElementById("urgencyCharge");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const serviceCount = document.getElementById("serviceCount");
const totalCollected = document.getElementById("totalCollected");
const mostRequestedService = document.getElementById("mostRequestedService");

const fields = [clientNameInput, serviceTypeInput, baseCostInput, urgencyChargeInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const clientName = clientNameInput.value.trim();
  const serviceType = serviceTypeInput.value.trim();
  const baseCost = Number(baseCostInput.value);
  const urgencyCharge = Number(urgencyChargeInput.value);

  if (!clientName) {
    showFormError("Ingresa el nombre del cliente.", clientNameInput);
    return;
  }

  if (!serviceType) {
    showFormError("Ingresa el tipo de servicio.", serviceTypeInput);
    return;
  }

  if (!Number.isFinite(baseCost) || baseCost < 0) {
    showFormError("El costo base debe ser un numero mayor o igual a 0.", baseCostInput);
    return;
  }

  if (!Number.isFinite(urgencyCharge) || urgencyCharge < 0) {
    showFormError("El recargo por urgencia debe ser un numero mayor o igual a 0.", urgencyChargeInput);
    return;
  }

  const total = baseCost + urgencyCharge;

  services.push({
    clientName,
    serviceType,
    baseCost,
    urgencyCharge,
    total
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  clientNameInput.focus();
});

fields.forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
  });
});

function showFormError(message, input) {
  formMessage.textContent = message;
  input.classList.add("input-error");
  input.focus();
}

function clearFormFeedback() {
  formMessage.textContent = "";
  fields.forEach((input) => input.classList.remove("input-error"));
}

function formatMoney(value) {
  return `Lps ${value.toFixed(2)}`;
}

function renderTable() {
  if (services.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = services
    .map((service, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${service.clientName}</td>
          <td>${service.serviceType}</td>
          <td>${formatMoney(service.baseCost)}</td>
          <td>${formatMoney(service.urgencyCharge)}</td>
          <td>${formatMoney(service.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (services.length === 0) {
    serviceCount.textContent = "0";
    totalCollected.textContent = "Lps 0.00";
    mostRequestedService.textContent = "-";
    return;
  }

  const collected = services.reduce((sum, service) => sum + service.total, 0);
  const serviceCounts = services.reduce((counts, service) => {
    counts[service.serviceType] = (counts[service.serviceType] || 0) + 1;
    return counts;
  }, {});

  const topService = Object.entries(serviceCounts).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  serviceCount.textContent = String(services.length);
  totalCollected.textContent = formatMoney(collected);
  mostRequestedService.textContent = `${topService[0]} (${topService[1]})`;
}
