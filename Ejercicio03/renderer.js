const products = [];

const form = document.getElementById("productForm");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const purchasePriceInput = document.getElementById("purchasePrice");
const salePriceInput = document.getElementById("salePrice");
const quantityInput = document.getElementById("quantity");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalInventoryValue = document.getElementById("totalInventoryValue");
const totalPotentialProfit = document.getElementById("totalPotentialProfit");
const highestValueProduct = document.getElementById("highestValueProduct");

const fields = [
  nameInput,
  categoryInput,
  purchasePriceInput,
  salePriceInput,
  quantityInput
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const purchasePrice = Number(purchasePriceInput.value);
  const salePrice = Number(salePriceInput.value);
  const quantity = Number(quantityInput.value);

  if (!name) {
    showFormError("Ingresa el nombre del producto.", nameInput);
    return;
  }

  if (!category) {
    showFormError("Ingresa la categoria del producto.", categoryInput);
    return;
  }

  if (!isValidMoney(purchasePrice)) {
    showFormError("El precio de compra debe ser un numero mayor o igual a 0.", purchasePriceInput);
    return;
  }

  if (!isValidMoney(salePrice)) {
    showFormError("El precio de venta debe ser un numero mayor o igual a 0.", salePriceInput);
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    showFormError("La cantidad debe ser un numero entero mayor o igual a 0.", quantityInput);
    return;
  }

  const inventoryValue = purchasePrice * quantity;
  const potentialProfit = (salePrice - purchasePrice) * quantity;

  products.push({
    name,
    category,
    purchasePrice,
    salePrice,
    quantity,
    inventoryValue,
    potentialProfit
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

function isValidMoney(value) {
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
  if (products.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = products
    .map((product, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${product.name}</td>
          <td>${product.category}</td>
          <td>${formatMoney(product.purchasePrice)}</td>
          <td>${formatMoney(product.salePrice)}</td>
          <td>${product.quantity}</td>
          <td>${formatMoney(product.inventoryValue)}</td>
          <td>${formatMoney(product.potentialProfit)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (products.length === 0) {
    totalInventoryValue.textContent = "Lps 0.00";
    totalPotentialProfit.textContent = "Lps 0.00";
    highestValueProduct.textContent = "-";
    return;
  }

  const inventoryTotal = products.reduce((sum, product) => sum + product.inventoryValue, 0);
  const profitTotal = products.reduce((sum, product) => sum + product.potentialProfit, 0);
  const highestProduct = products.reduce((currentMax, product) => {
    return product.inventoryValue > currentMax.inventoryValue ? product : currentMax;
  });

  totalInventoryValue.textContent = formatMoney(inventoryTotal);
  totalPotentialProfit.textContent = formatMoney(profitTotal);
  highestValueProduct.textContent = `${highestProduct.name} (${formatMoney(highestProduct.inventoryValue)})`;
}
