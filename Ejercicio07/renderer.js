const DISCOUNT_RATE = 0.1;
const DISCOUNT_MINIMUM = 1000;
const orders = [];

const form = document.getElementById("orderForm");
const customerNameInput = document.getElementById("customerName");
const productNameInput = document.getElementById("productName");
const quantityInput = document.getElementById("quantity");
const unitPriceInput = document.getElementById("unitPrice");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalSold = document.getElementById("totalSold");
const mostRequestedProduct = document.getElementById("mostRequestedProduct");
const topCustomer = document.getElementById("topCustomer");

const fields = [customerNameInput, productNameInput, quantityInput, unitPriceInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const customerName = customerNameInput.value.trim();
  const productName = productNameInput.value.trim();
  const quantity = Number(quantityInput.value);
  const unitPrice = Number(unitPriceInput.value);

  if (!customerName) {
    showFormError("Ingresa el nombre del cliente.", customerNameInput);
    return;
  }

  if (!productName) {
    showFormError("Ingresa el producto solicitado.", productNameInput);
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    showFormError("La cantidad debe ser un numero entero mayor a 0.", quantityInput);
    return;
  }

  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    showFormError("El precio unitario debe ser un numero mayor o igual a 0.", unitPriceInput);
    return;
  }

  const subtotal = quantity * unitPrice;
  const discount = subtotal >= DISCOUNT_MINIMUM ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;

  orders.push({
    customerName,
    productName,
    quantity,
    unitPrice,
    subtotal,
    discount,
    total
  });

  renderTable();
  renderSummary();
  form.reset();
  clearFormFeedback();
  customerNameInput.focus();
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
  if (orders.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = orders
    .map((order, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${order.customerName}</td>
          <td>${order.productName}</td>
          <td>${order.quantity}</td>
          <td>${formatMoney(order.unitPrice)}</td>
          <td>${formatMoney(order.subtotal)}</td>
          <td>${formatMoney(order.discount)}</td>
          <td>${formatMoney(order.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (orders.length === 0) {
    totalSold.textContent = "Lps 0.00";
    mostRequestedProduct.textContent = "-";
    topCustomer.textContent = "-";
    return;
  }

  const soldTotal = orders.reduce((sum, order) => sum + order.total, 0);
  const productQuantities = orders.reduce((counts, order) => {
    counts[order.productName] = (counts[order.productName] || 0) + order.quantity;
    return counts;
  }, {});
  const customerTotals = orders.reduce((totals, order) => {
    totals[order.customerName] = (totals[order.customerName] || 0) + order.total;
    return totals;
  }, {});

  const topProduct = Object.entries(productQuantities).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });
  const topBuyer = Object.entries(customerTotals).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  totalSold.textContent = formatMoney(soldTotal);
  mostRequestedProduct.textContent = `${topProduct[0]} (${topProduct[1]})`;
  topCustomer.textContent = `${topBuyer[0]} (${formatMoney(topBuyer[1])})`;
}
