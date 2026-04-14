const pacientes = [];

const formPaciente = document.getElementById("formPaciente");
const nombreInput = document.getElementById("nombre");
const edadInput = document.getElementById("edad");
const consultaInput = document.getElementById("consulta");
const mensaje = document.getElementById("mensaje");

const tablaPacientes = document.getElementById("tablaPacientes");
const filaVacia = document.getElementById("filaVacia");

const totalPacientes = document.getElementById("totalPacientes");
const totalRecaudado = document.getElementById("totalRecaudado");
const totalGeneral = document.getElementById("totalGeneral");
const totalEspecialista = document.getElementById("totalEspecialista");
const totalEmergencia = document.getElementById("totalEmergencia");

formPaciente.addEventListener("submit", function (e) {
  e.preventDefault();
  quitarErrores();
  mensaje.textContent = "";

  const nombre = nombreInput.value.trim();
  const edad = Number(edadInput.value);
  const consulta = consultaInput.value;

  if (nombre === "") {
    mensaje.textContent = "Escriba el nombre del paciente.";
    nombreInput.classList.add("error");
    nombreInput.focus();
    return;
  }

  if (Number.isNaN(edad) || edad < 0) {
    mensaje.textContent = "Ingrese una edad valida.";
    edadInput.classList.add("error");
    edadInput.focus();
    return;
  }

  if (consulta === "") {
    mensaje.textContent = "Seleccione un tipo de consulta.";
    consultaInput.classList.add("error");
    consultaInput.focus();
    return;
  }

  let precioBase = 0;

  if (consulta === "General") {
    precioBase = 500;
  } else if (consulta === "Especialista") {
    precioBase = 750;
  } else if (consulta === "Emergencia") {
    precioBase = 900;
  }

  let ajuste = 0;
  let textoAjuste = "Sin cambio";

  if (edad < 12) {
    ajuste = precioBase * 0.15;
    textoAjuste = "Descuento 15%";
  } else if (edad >= 60) {
    ajuste = precioBase * 0.2;
    textoAjuste = "Descuento 20%";
  }

  let total = precioBase - ajuste;

  if (consulta === "Emergencia") {
    const recargo = precioBase * 0.1;
    total = total + recargo;

    if (textoAjuste === "Sin cambio") {
      textoAjuste = "Recargo 10%";
    } else {
      textoAjuste = textoAjuste + " y recargo 10%";
    }
  }

  const paciente = {
    nombre: nombre,
    edad: edad,
    consulta: consulta,
    precioBase: precioBase,
    textoAjuste: textoAjuste,
    total: total
  };

  pacientes.push(paciente);

  mostrarTabla();
  mostrarResumen();

  formPaciente.reset();
  mensaje.textContent = "Paciente registrado correctamente.";
  nombreInput.focus();
});

nombreInput.addEventListener("input", quitarErrores);
edadInput.addEventListener("input", quitarErrores);
consultaInput.addEventListener("change", quitarErrores);

function quitarErrores() {
  nombreInput.classList.remove("error");
  edadInput.classList.remove("error");
  consultaInput.classList.remove("error");
}

function mostrarTabla() {
  if (pacientes.length === 0) {
    filaVacia.style.display = "";
    return;
  }

  filaVacia.style.display = "none";

  let filas = "";

  for (let i = 0; i < pacientes.length; i++) {
    filas += `
      <tr>
        <td>${i + 1}</td>
        <td>${pacientes[i].nombre}</td>
        <td>${pacientes[i].edad}</td>
        <td>${pacientes[i].consulta}</td>
        <td>L ${pacientes[i].precioBase.toFixed(2)}</td>
        <td>${pacientes[i].textoAjuste}</td>
        <td>L ${pacientes[i].total.toFixed(2)}</td>
      </tr>
    `;
  }

  tablaPacientes.innerHTML = filas;
}

function mostrarResumen() {
  let suma = 0;
  let contadorGeneral = 0;
  let contadorEspecialista = 0;
  let contadorEmergencia = 0;

  for (let i = 0; i < pacientes.length; i++) {
    suma = suma + pacientes[i].total;

    if (pacientes[i].consulta === "General") {
      contadorGeneral++;
    } else if (pacientes[i].consulta === "Especialista") {
      contadorEspecialista++;
    } else if (pacientes[i].consulta === "Emergencia") {
      contadorEmergencia++;
    }
  }

  totalPacientes.textContent = pacientes.length;
  totalRecaudado.textContent = "L " + suma.toFixed(2);
  totalGeneral.textContent = contadorGeneral;
  totalEspecialista.textContent = contadorEspecialista;
  totalEmergencia.textContent = contadorEmergencia;
}
