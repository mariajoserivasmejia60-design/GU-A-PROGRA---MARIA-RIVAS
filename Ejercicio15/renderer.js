const BONUS_THRESHOLD = 100;
const BONUS_AMOUNT = 500;
const productions = [];

const form = document.getElementById("productionForm");
const employeeNameInput = document.getElementById("employeeName");
const unitsProducedInput = document.getElementById("unitsProduced");
const payPerUnitInput = document.getElementById("payPerUnit");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalPaid = document.getElementById("totalPaid");
const highestProduction = document.getElementById("highestProduction");
const lowestProduction = document.getElementById("lowestProduction");
const averageProduction = document.getElementById("averageProduction");

const fields = [employeeNameInput, unitsProducedInput, payPerUnitInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const employeeName = employeeNameInput.value.trim();
  const unitsProduced = Number(unitsProducedInput.value);
  const payPerUnit = Number(payPerUnitInput.value);

  if (!employeeName) {
    showFormError("Ingresa el nombre del empleado.", employeeNameInput);
    return;
  }

  if (!Number.isInteger(unitsProduced) || unitsProduced <= 0) {
    showFormError("Las unidades producidas deben ser un numero entero mayor a 0.", unitsProducedInput);
    return;
  }

  if (!Number.isFinite(payPerUnit) || payPerUnit < 0) {
    showFormError("El pago por unidad debe ser un numero mayor o igual a 0.", payPerUnitInput);
    return;
  }

  const bonus = unitsProduced > BONUS_THRESHOLD ? BONUS_AMOUNT : 0;
  const totalToPay = unitsProduced * payPerUnit + bonus;

  productions.push({
    employeeName,
    unitsProduced,
    payPerUnit,
    bonus,
    totalToPay
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  employeeNameInput.focus();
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
  if (productions.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = productions
    .map((production, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${production.employeeName}</td>
          <td>${production.unitsProduced}</td>
          <td>${formatMoney(production.payPerUnit)}</td>
          <td>${formatMoney(production.bonus)}</td>
          <td>${formatMoney(production.totalToPay)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (productions.length === 0) {
    totalPaid.textContent = "Lps 0.00";
    highestProduction.textContent = "-";
    lowestProduction.textContent = "-";
    averageProduction.textContent = "0.00";
    return;
  }

  const paid = productions.reduce((sum, production) => sum + production.totalToPay, 0);
  const totalUnits = productions.reduce((sum, production) => sum + production.unitsProduced, 0);
  const maxProduction = productions.reduce((currentMax, production) => {
    return production.unitsProduced > currentMax.unitsProduced ? production : currentMax;
  });
  const minProduction = productions.reduce((currentMin, production) => {
    return production.unitsProduced < currentMin.unitsProduced ? production : currentMin;
  });
  const average = totalUnits / productions.length;

  totalPaid.textContent = formatMoney(paid);
  highestProduction.textContent = `${maxProduction.employeeName} (${maxProduction.unitsProduced})`;
  lowestProduction.textContent = `${minProduction.employeeName} (${minProduction.unitsProduced})`;
  averageProduction.textContent = average.toFixed(2);
}
