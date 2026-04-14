const DISCOUNT_RATE = 0.08;
const DISCOUNT_CLASS_COUNT = 5;
const enrollments = [];

const form = document.getElementById("enrollmentForm");
const studentNameInput = document.getElementById("studentName");
const careerInput = document.getElementById("career");
const classCountInput = document.getElementById("classCount");
const costPerClassInput = document.getElementById("costPerClass");
const formMessage = document.getElementById("formMessage");

const tableBody = document.getElementById("tableBody");
const emptyRow = document.getElementById("emptyRow");

const studentCount = document.getElementById("studentCount");
const totalCollected = document.getElementById("totalCollected");
const topCareer = document.getElementById("topCareer");

const fields = [studentNameInput, careerInput, classCountInput, costPerClassInput];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  const studentName = studentNameInput.value.trim();
  const career = careerInput.value.trim();
  const classCount = Number(classCountInput.value);
  const costPerClass = Number(costPerClassInput.value);

  if (!studentName) {
    showFormError("Ingresa el nombre del estudiante.", studentNameInput);
    return;
  }

  if (!career) {
    showFormError("Ingresa la carrera del estudiante.", careerInput);
    return;
  }

  if (!Number.isInteger(classCount) || classCount <= 0) {
    showFormError("La cantidad de clases debe ser un numero entero mayor a 0.", classCountInput);
    return;
  }

  if (!Number.isFinite(costPerClass) || costPerClass < 0) {
    showFormError("El costo por clase debe ser un numero mayor o igual a 0.", costPerClassInput);
    return;
  }

  const subtotal = classCount * costPerClass;
  const discount = classCount >= DISCOUNT_CLASS_COUNT ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;

  enrollments.push({
    studentName,
    career,
    classCount,
    costPerClass,
    subtotal,
    discount,
    total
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
  if (enrollments.length === 0) {
    emptyRow.style.display = "";
    return;
  }

  emptyRow.style.display = "none";
  tableBody.innerHTML = enrollments
    .map((enrollment, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${enrollment.studentName}</td>
          <td>${enrollment.career}</td>
          <td>${enrollment.classCount}</td>
          <td>${formatMoney(enrollment.costPerClass)}</td>
          <td>${formatMoney(enrollment.subtotal)}</td>
          <td>${formatMoney(enrollment.discount)}</td>
          <td>${formatMoney(enrollment.total)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderSummary() {
  if (enrollments.length === 0) {
    studentCount.textContent = "0";
    totalCollected.textContent = "Lps 0.00";
    topCareer.textContent = "-";
    return;
  }

  const collected = enrollments.reduce((sum, enrollment) => sum + enrollment.total, 0);
  const careerCounts = enrollments.reduce((counts, enrollment) => {
    counts[enrollment.career] = (counts[enrollment.career] || 0) + 1;
    return counts;
  }, {});

  const bestCareer = Object.entries(careerCounts).reduce((currentMax, entry) => {
    return entry[1] > currentMax[1] ? entry : currentMax;
  });

  studentCount.textContent = String(enrollments.length);
  totalCollected.textContent = formatMoney(collected);
  topCareer.textContent = `${bestCareer[0]} (${bestCareer[1]})`;
}
