const TAX_RATE = 0.15;
const ROOM_RATES = {
  Sencilla: 1200,
  Doble: 1800,
  Suite: 3000
};

const rentals = [];

const form = document.getElementById("rentalForm");
const nameInput = document.getElementById("name");
const roomTypeInput = document.getElementById("roomType");
const daysInput = document.getElementById("days");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const clientCount = document.getElementById("clientCount");
const totalCollected = document.getElementById("totalCollected");
const mostRequestedRoom = document.getElementById("mostRequestedRoom");

const fields = [nameInput, roomTypeInput, daysInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const name = nameInput.value.trim();
  const roomType = roomTypeInput.value;
  const days = Number(daysInput.value);

  if (!name) {
    showFormError("Ingresa el nombre del cliente.", nameInput);
    return;
  }

  if (!ROOM_RATES[roomType]) {
    showFormError("Selecciona un tipo de habitacion valido.", roomTypeInput);
    return;
  }

  if (!Number.isInteger(days) || days <= 0) {
    showFormError("Los dias de estadia deben ser un numero entero mayor a 0.", daysInput);
    return;
  }

  const dailyRate = ROOM_RATES[roomType];
  const subtotal = dailyRate * days;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  rentals.push({
    name,
    roomType,
    days,
    dailyRate,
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
  if (rentals.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = rentals
    .map((rental, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${rental.name}</td>
          <td>${rental.roomType}</td>
          <td>${rental.days}</td>
          <td>${formatMoney(rental.dailyRate)}</td>
          <td>${formatMoney(rental.subtotal)}</td>
          <td>${formatMoney(rental.tax)}</td>
          <td>${formatMoney(rental.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (rentals.length === 0) {
    clientCount.textContent = "0";
    totalCollected.textContent = "Lps 0.00";
    mostRequestedRoom.textContent = "-";
    return;
  }

  const totalRevenue = rentals.reduce((sum, rental) => sum + rental.total, 0);
  const roomCounts = rentals.reduce((counts, rental) => {
    counts[rental.roomType] = (counts[rental.roomType] || 0) + 1;
    return counts;
  }, {});

  const mostRequested = Object.entries(roomCounts).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  clientCount.textContent = String(rentals.length);
  totalCollected.textContent = formatMoney(totalRevenue);
  mostRequestedRoom.textContent = `${mostRequested[0]} (${mostRequested[1]})`;
}
