const sales = [];

const form = document.getElementById("salesForm");
const sellerNameInput = document.getElementById("sellerName");
const salesAmountInput = document.getElementById("salesAmount");
const commissionInput = document.getElementById("commission");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalSold = document.getElementById("totalSold");
const totalCommissions = document.getElementById("totalCommissions");
const highestSale = document.getElementById("highestSale");
const lowestSale = document.getElementById("lowestSale");

const fields = [sellerNameInput, salesAmountInput, commissionInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const sellerName = sellerNameInput.value.trim();
  const salesAmount = Number(salesAmountInput.value);
  const commission = Number(commissionInput.value);

  if (!sellerName) {
    showFormError("Ingresa el nombre del vendedor.", sellerNameInput);
    return;
  }

  if (!Number.isFinite(salesAmount) || salesAmount < 0) {
    showFormError("El monto vendido debe ser un numero mayor o igual a 0.", salesAmountInput);
    return;
  }

  if (!Number.isFinite(commission) || commission < 0) {
    showFormError("La comision debe ser un numero mayor o igual a 0.", commissionInput);
    return;
  }

  const totalReceived = salesAmount + commission;

  sales.push({
    sellerName,
    salesAmount,
    commission,
    totalReceived
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  sellerNameInput.focus();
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
  if (sales.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = sales
    .map((sale, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${sale.sellerName}</td>
          <td>${formatMoney(sale.salesAmount)}</td>
          <td>${formatMoney(sale.commission)}</td>
          <td>${formatMoney(sale.totalReceived)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (sales.length === 0) {
    totalSold.textContent = "Lps 0.00";
    totalCommissions.textContent = "Lps 0.00";
    highestSale.textContent = "-";
    lowestSale.textContent = "-";
    return;
  }

  const sold = sales.reduce((sum, sale) => sum + sale.salesAmount, 0);
  const commissions = sales.reduce((sum, sale) => sum + sale.commission, 0);
  const maxSale = sales.reduce((currentMax, sale) => {
    return sale.salesAmount > currentMax.salesAmount ? sale : currentMax;
  });
  const minSale = sales.reduce((currentMin, sale) => {
    return sale.salesAmount < currentMin.salesAmount ? sale : currentMin;
  });

  totalSold.textContent = formatMoney(sold);
  totalCommissions.textContent = formatMoney(commissions);
  highestSale.textContent = `${maxSale.sellerName} (${formatMoney(maxSale.salesAmount)})`;
  lowestSale.textContent = `${minSale.sellerName} (${formatMoney(minSale.salesAmount)})`;
}
