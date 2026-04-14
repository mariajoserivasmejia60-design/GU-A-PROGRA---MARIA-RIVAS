const SHIPPING_RULES = {
  Economico: { ratePerKilo: 18, surcharge: 0 },
  Express: { ratePerKilo: 25, surcharge: 35 },
  Urgente: { ratePerKilo: 32, surcharge: 60 }
};

const shipments = [];

const form = document.getElementById("shipmentForm");
const senderInput = document.getElementById("sender");
const destinationInput = document.getElementById("destination");
const weightInput = document.getElementById("weight");
const shippingTypeInput = document.getElementById("shippingType");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const shipmentCount = document.getElementById("shipmentCount");
const totalCollected = document.getElementById("totalCollected");
const mostUsedType = document.getElementById("mostUsedType");
const mostExpensiveShipment = document.getElementById("mostExpensiveShipment");

const fields = [senderInput, destinationInput, weightInput, shippingTypeInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const sender = senderInput.value.trim();
  const destination = destinationInput.value.trim();
  const weight = Number(weightInput.value);
  const shippingType = shippingTypeInput.value;

  if (!sender) {
    showFormError("Ingresa el nombre del remitente.", senderInput);
    return;
  }

  if (!destination) {
    showFormError("Ingresa el destino del envio.", destinationInput);
    return;
  }

  if (!Number.isFinite(weight) || weight <= 0) {
    showFormError("El peso debe ser un numero mayor a 0.", weightInput);
    return;
  }

  if (!(shippingType in SHIPPING_RULES)) {
    showFormError("Selecciona un tipo de envio valido.", shippingTypeInput);
    return;
  }

  const { ratePerKilo, surcharge } = SHIPPING_RULES[shippingType];
  const totalCost = weight * ratePerKilo + surcharge;

  shipments.push({
    sender,
    destination,
    weight,
    shippingType,
    ratePerKilo,
    surcharge,
    totalCost
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  senderInput.focus();
});

fields.forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
  });

  input.addEventListener("change", () => {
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

function formatWeight(value) {
  return `${value.toFixed(2)} kg`;
}

function renderTable() {
  if (shipments.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = shipments
    .map((shipment, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${shipment.sender}</td>
          <td>${shipment.destination}</td>
          <td>${formatWeight(shipment.weight)}</td>
          <td>${shipment.shippingType}</td>
          <td>${formatMoney(shipment.ratePerKilo)}</td>
          <td>${formatMoney(shipment.surcharge)}</td>
          <td>${formatMoney(shipment.totalCost)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (shipments.length === 0) {
    shipmentCount.textContent = "0";
    totalCollected.textContent = "Lps 0.00";
    mostUsedType.textContent = "-";
    mostExpensiveShipment.textContent = "-";
    return;
  }

  const collected = shipments.reduce((sum, shipment) => sum + shipment.totalCost, 0);
  const typeCounts = shipments.reduce((counts, shipment) => {
    counts[shipment.shippingType] = (counts[shipment.shippingType] || 0) + 1;
    return counts;
  }, {});
  const expensiveShipment = shipments.reduce((currentMax, shipment) => {
    return shipment.totalCost > currentMax.totalCost ? shipment : currentMax;
  });

  const topType = Object.entries(typeCounts).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  shipmentCount.textContent = String(shipments.length);
  totalCollected.textContent = formatMoney(collected);
  mostUsedType.textContent = `${topType[0]} (${topType[1]})`;
  mostExpensiveShipment.textContent = `${expensiveShipment.sender} (${formatMoney(expensiveShipment.totalCost)})`;
}
