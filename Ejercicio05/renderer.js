const TAX_RATE = 0.15;
const customers = [];

const form = document.getElementById("energyForm");
const nameInput = document.getElementById("name");
const consumptionInput = document.getElementById("consumption");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalBilled = document.getElementById("totalBilled");
const highestConsumption = document.getElementById("highestConsumption");
const lowestConsumption = document.getElementById("lowestConsumption");
const averageConsumption = document.getElementById("averageConsumption");

const fields = [nameInput, consumptionInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const name = nameInput.value.trim();
  const consumption = Number(consumptionInput.value);

  if (!name) {
    showFormError("Ingresa el nombre del cliente.", nameInput);
    return;
  }

  if (!Number.isFinite(consumption) || consumption < 0) {
    showFormError("El consumo debe ser un numero mayor o igual a 0.", consumptionInput);
    return;
  }

  const rate = getRate(consumption);
  const subtotal = consumption * rate;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  customers.push({
    name,
    consumption,
    rate,
    subtotal,
    tax,
    total
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  nameInput.focus();
});

fields.forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
  });
});

function getRate(consumption) {
  if (consumption <= 100) {
    return 4.5;
  }

  if (consumption <= 300) {
    return 6.25;
  }

  return 7.8;
}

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

function formatConsumption(value) {
  return `${value.toFixed(2)} kW`;
}

function renderTable() {
  if (customers.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = customers
    .map((customer, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${customer.name}</td>
          <td>${formatConsumption(customer.consumption)}</td>
          <td>${formatMoney(customer.rate)} / kW</td>
          <td>${formatMoney(customer.subtotal)}</td>
          <td>${formatMoney(customer.tax)}</td>
          <td>${formatMoney(customer.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (customers.length === 0) {
    totalBilled.textContent = "Lps 0.00";
    highestConsumption.textContent = "-";
    lowestConsumption.textContent = "-";
    averageConsumption.textContent = "0.00 kW";
    return;
  }

  const billedTotal = customers.reduce((sum, customer) => sum + customer.total, 0);
  const totalConsumption = customers.reduce((sum, customer) => sum + customer.consumption, 0);
  const maxCustomer = customers.reduce((currentMax, customer) => {
    return customer.consumption > currentMax.consumption ? customer : currentMax;
  });
  const minCustomer = customers.reduce((currentMin, customer) => {
    return customer.consumption < currentMin.consumption ? customer : currentMin;
  });
  const avgConsumption = totalConsumption / customers.length;

  totalBilled.textContent = formatMoney(billedTotal);
  highestConsumption.textContent = `${maxCustomer.name} (${formatConsumption(maxCustomer.consumption)})`;
  lowestConsumption.textContent = `${minCustomer.name} (${formatConsumption(minCustomer.consumption)})`;
  averageConsumption.textContent = formatConsumption(avgConsumption);
}
