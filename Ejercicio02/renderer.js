const EXTRA_HOURS_LIMIT = 40;
const employees = [];

const form = document.getElementById("payrollForm");
const nameInput = document.getElementById("name");
const hourlyRateInput = document.getElementById("hourlyRate");
const hoursWorkedInput = document.getElementById("hoursWorked");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const totalPayroll = document.getElementById("totalPayroll");
const highestSalary = document.getElementById("highestSalary");
const lowestSalary = document.getElementById("lowestSalary");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const hourlyRate = Number(hourlyRateInput.value);
  const hoursWorked = Number(hoursWorkedInput.value);

  if (!name) {
    alert("Ingresa el nombre del empleado.");
    return;
  }

  if (!isValidNumber(hourlyRate) || !isValidNumber(hoursWorked)) {
    alert("Salario por hora y horas trabajadas deben ser mayores o iguales a 0.");
    return;
  }

  const regularHours = Math.min(hoursWorked, EXTRA_HOURS_LIMIT);
  const extraHours = Math.max(hoursWorked - EXTRA_HOURS_LIMIT, 0);

  const baseSalary = regularHours * hourlyRate;
  const overtimePay = extraHours * hourlyRate * 2;
  const finalSalary = baseSalary + overtimePay;

  employees.push({
    name,
    hourlyRate,
    hoursWorked,
    baseSalary,
    overtimePay,
    finalSalary
  });

  renderTable();
  renderSummary();
  form.reset();
  nameInput.focus();
});

function isValidNumber(value) {
  return Number.isFinite(value) && value >= 0;
}

function formatMoney(value) {
  return `L ${value.toFixed(2)}`;
}

function renderTable() {
  if (employees.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = employees
    .map((employee, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${employee.name}</td>
          <td>${formatMoney(employee.hourlyRate)}</td>
          <td>${employee.hoursWorked.toFixed(2)}</td>
          <td>${formatMoney(employee.baseSalary)}</td>
          <td>${formatMoney(employee.overtimePay)}</td>
          <td>${formatMoney(employee.finalSalary)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (employees.length === 0) {
    totalPayroll.textContent = "L 0.00";
    highestSalary.textContent = "-";
    lowestSalary.textContent = "-";
    return;
  }

  const total = employees.reduce((sum, employee) => sum + employee.finalSalary, 0);
  const maxEmployee = employees.reduce((a, b) => (b.finalSalary > a.finalSalary ? b : a));
  const minEmployee = employees.reduce((a, b) => (b.finalSalary < a.finalSalary ? b : a));

  totalPayroll.textContent = formatMoney(total);
  highestSalary.textContent = `${maxEmployee.name} (${formatMoney(maxEmployee.finalSalary)})`;
  lowestSalary.textContent = `${minEmployee.name} (${formatMoney(minEmployee.finalSalary)})`;
}
