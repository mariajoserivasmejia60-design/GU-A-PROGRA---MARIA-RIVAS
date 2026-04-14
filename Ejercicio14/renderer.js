const loans = [];

const form = document.getElementById("loanForm");
const studentNameInput = document.getElementById("studentName");
const bookNameInput = document.getElementById("bookName");
const daysInput = document.getElementById("days");
const lateFeeInput = document.getElementById("lateFee");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const loanCount = document.getElementById("loanCount");
const totalLateFees = document.getElementById("totalLateFees");
const mostRequestedBook = document.getElementById("mostRequestedBook");

const fields = [studentNameInput, bookNameInput, daysInput, lateFeeInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const studentName = studentNameInput.value.trim();
  const bookName = bookNameInput.value.trim();
  const days = Number(daysInput.value);
  const lateFee = Number(lateFeeInput.value);

  if (!studentName) {
    showFormError("Ingresa el nombre del estudiante.", studentNameInput);
    return;
  }

  if (!bookName) {
    showFormError("Ingresa el nombre del libro.", bookNameInput);
    return;
  }

  if (!Number.isInteger(days) || days <= 0) {
    showFormError("La cantidad de dias debe ser un numero entero mayor a 0.", daysInput);
    return;
  }

  if (!Number.isFinite(lateFee) || lateFee < 0) {
    showFormError("La multa debe ser un numero mayor o igual a 0.", lateFeeInput);
    return;
  }

  const totalToPay = lateFee;

  loans.push({
    studentName,
    bookName,
    days,
    lateFee,
    totalToPay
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
  if (loans.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = loans
    .map((loan, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${loan.studentName}</td>
          <td>${loan.bookName}</td>
          <td>${loan.days}</td>
          <td>${formatMoney(loan.lateFee)}</td>
          <td>${formatMoney(loan.totalToPay)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (loans.length === 0) {
    loanCount.textContent = "0";
    totalLateFees.textContent = "Lps 0.00";
    mostRequestedBook.textContent = "-";
    return;
  }

  const lateFees = loans.reduce((sum, loan) => sum + loan.lateFee, 0);
  const bookCounts = loans.reduce((counts, loan) => {
    counts[loan.bookName] = (counts[loan.bookName] || 0) + 1;
    return counts;
  }, {});

  const topBook = Object.entries(bookCounts).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  loanCount.textContent = String(loans.length);
  totalLateFees.textContent = formatMoney(lateFees);
  mostRequestedBook.textContent = `${topBook[0]} (${topBook[1]})`;
}
