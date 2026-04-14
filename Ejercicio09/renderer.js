const CLIENT_DISCOUNTS = {
  Normal: 0,
  Frecuente: 0.05,
  Mayorista: 0.1
};

const sales = [];

const form = document.getElementById("salesForm");
const partNameInput = document.getElementById("partName");
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const clientTypeInput = document.getElementById("clientType");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalSold = document.getElementById("totalSold");
const topPart = document.getElementById("topPart");
const totalDiscounts = document.getElementById("totalDiscounts");

const fields = [partNameInput, priceInput, quantityInput, clientTypeInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const partName = partNameInput.value.trim();
  const price = Number(priceInput.value);
  const quantity = Number(quantityInput.value);
  const clientType = clientTypeInput.value;

  if (!partName) {
    showFormError("Ingresa el nombre del repuesto.", partNameInput);
    return;
  }

  if (!Number.isFinite(price) || price < 0) {
    showFormError("El precio debe ser un numero mayor o igual a 0.", priceInput);
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    showFormError("La cantidad debe ser un numero entero mayor a 0.", quantityInput);
    return;
  }

  if (!(clientType in CLIENT_DISCOUNTS)) {
    showFormError("Selecciona un tipo de cliente valido.", clientTypeInput);
    return;
  }

  const subtotal = price * quantity;
  const discount = subtotal * CLIENT_DISCOUNTS[clientType];
  const total = subtotal - discount;

  sales.push({
    partName,
    price,
    quantity,
    clientType,
    subtotal,
    discount,
    total
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  partNameInput.focus();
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
          <td>${sale.partName}</td>
          <td>${formatMoney(sale.price)}</td>
          <td>${sale.quantity}</td>
          <td>${sale.clientType}</td>
          <td>${formatMoney(sale.subtotal)}</td>
          <td>${formatMoney(sale.discount)}</td>
          <td>${formatMoney(sale.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (sales.length === 0) {
    totalSold.textContent = "Lps 0.00";
    topPart.textContent = "-";
    totalDiscounts.textContent = "Lps 0.00";
    return;
  }

  const sold = sales.reduce((sum, sale) => sum + sale.total, 0);
  const discounts = sales.reduce((sum, sale) => sum + sale.discount, 0);
  const incomeByPart = sales.reduce((totals, sale) => {
    totals[sale.partName] = (totals[sale.partName] || 0) + sale.total;
    return totals;
  }, {});

  const bestPart = Object.entries(incomeByPart).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  totalSold.textContent = formatMoney(sold);
  topPart.textContent = `${bestPart[0]} (${formatMoney(bestPart[1])})`;
  totalDiscounts.textContent = formatMoney(discounts);
}
