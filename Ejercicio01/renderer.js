const PASSING_GRADE = 70;
const students = [];

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const groupAverage = document.getElementById("groupAverage");
const maxAverage = document.getElementById("maxAverage");
const minAverage = document.getElementById("minAverage");
const approvedCount = document.getElementById("approvedCount");
const failedCount = document.getElementById("failedCount");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const n1 = Number(grade1Input.value);
  const n2 = Number(grade2Input.value);
  const n3 = Number(grade3Input.value);

  if (!name) {
    alert("Ingresa el nombre del estudiante.");
    return;
  }

  if (!isValid(n1) || !isValid(n2) || !isValid(n3)) {
    alert("Las notas deben estar entre 0 y 100.");
    return;
  }

  const average = (n1 + n2 + n3) / 3;
  const status = average >= PASSING_GRADE ? "Aprobado" : "Reprobado";

  students.push({ name, n1, n2, n3, average, status });
  renderTable();
  renderSummary();
  form.reset();
  nameInput.focus();
});

function isValid(value) {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

function renderTable() {
  if (students.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = students
    .map((s, index) => {
      const stateClass = s.status === "Aprobado" ? "ok" : "bad";
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${s.name}</td>
          <td>${s.n1.toFixed(2)}</td>
          <td>${s.n2.toFixed(2)}</td>
          <td>${s.n3.toFixed(2)}</td>
          <td>${s.average.toFixed(2)}</td>
          <td class="${stateClass}">${s.status}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (students.length === 0) {
    groupAverage.textContent = "0.00";
    maxAverage.textContent = "-";
    minAverage.textContent = "-";
    approvedCount.textContent = "0";
    failedCount.textContent = "0";
    return;
  }

  const total = students.reduce((sum, s) => sum + s.average, 0);
  const avgGroup = total / students.length;
  const maxStudent = students.reduce((a, b) => (b.average > a.average ? b : a));
  const minStudent = students.reduce((a, b) => (b.average < a.average ? b : a));
  const approved = students.filter((s) => s.status === "Aprobado").length;

  groupAverage.textContent = avgGroup.toFixed(2);
  maxAverage.textContent = `${maxStudent.name} (${maxStudent.average.toFixed(2)})`;
  minAverage.textContent = `${minStudent.name} (${minStudent.average.toFixed(2)})`;
  approvedCount.textContent = String(approved);
  failedCount.textContent = String(students.length - approved);
}