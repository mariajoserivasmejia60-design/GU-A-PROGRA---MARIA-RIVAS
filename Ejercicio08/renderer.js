const payments = [];

const form = document.getElementById("paymentForm");
const studentNameInput = document.getElementById("studentName");
const monthlyFeeInput = document.getElementById("monthlyFee");
const surchargeInput = document.getElementById("surcharge");
const discountInput = document.getElementById("discount");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalCollected = document.getElementById("totalCollected");
const totalDiscounts = document.getElementById("totalDiscounts");
const highestPayment = document.getElementById("highestPayment");
const lowestPayment = document.getElementById("lowestPayment");

const fields = [studentNameInput, monthlyFeeInput, surchargeInput, discountInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const studentName = studentNameInput.value.trim();
  const monthlyFee = Number(monthlyFeeInput.value);
  const surcharge = Number(surchargeInput.value);
  const discount = Number(discountInput.value);

  if (!studentName) {
    showFormError("Ingresa el nombre del estudiante.", studentNameInput);
    return;
  }

  if (!isValidAmount(monthlyFee)) {
    showFormError("La mensualidad debe ser un numero mayor o igual a 0.", monthlyFeeInput);
    return;
  }

  if (!isValidAmount(surcharge)) {
    showFormError("Los recargos deben ser un numero mayor o igual a 0.", surchargeInput);
    return;
  }

  if (!isValidAmount(discount)) {
    showFormError("Los descuentos deben ser un numero mayor o igual a 0.", discountInput);
    return;
  }

  const totalPayment = monthlyFee + surcharge - discount;

  if (totalPayment < 0) {
    showFormError("El total a pagar no puede ser negativo.", discountInput);
    return;
  }

  payments.push({
    studentName,
    monthlyFee,
    surcharge,
    discount,
    totalPayment
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  studentNameInput.focus();
});

fields.forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
  });
});

function isValidAmount(value) {
  return Number.isFinite(value) && value >= 0;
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

function renderTable() {
  if (payments.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = payments
    .map((payment, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${payment.studentName}</td>
          <td>${formatMoney(payment.monthlyFee)}</td>
          <td>${formatMoney(payment.surcharge)}</td>
          <td>${formatMoney(payment.discount)}</td>
          <td>${formatMoney(payment.totalPayment)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (payments.length === 0) {
    totalCollected.textContent = "Lps 0.00";
    totalDiscounts.textContent = "Lps 0.00";
    highestPayment.textContent = "-";
    lowestPayment.textContent = "-";
    return;
  }

  const collected = payments.reduce((sum, payment) => sum + payment.totalPayment, 0);
  const discounts = payments.reduce((sum, payment) => sum + payment.discount, 0);
  const maxPayment = payments.reduce((currentMax, payment) => {
    return payment.totalPayment > currentMax.totalPayment ? payment : currentMax;
  });
  const minPayment = payments.reduce((currentMin, payment) => {
    return payment.totalPayment < currentMin.totalPayment ? payment : currentMin;
  });

  totalCollected.textContent = formatMoney(collected);
  totalDiscounts.textContent = formatMoney(discounts);
  highestPayment.textContent = `${maxPayment.studentName} (${formatMoney(maxPayment.totalPayment)})`;
  lowestPayment.textContent = `${minPayment.studentName} (${formatMoney(minPayment.totalPayment)})`;
}
