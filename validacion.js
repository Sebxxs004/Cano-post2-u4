"use strict";

// Referencias principales
const form = document.querySelector("#form-registro");
const mensajeExito = document.querySelector("#mensaje-exito");

// Funciones de retroalimentacion visual
const mostrarError = (campoID, mensaje) => {
  const campo = document.querySelector(`#${campoID}`);
  const span = document.querySelector(`#error-${campoID}`);

  campo.setCustomValidity(mensaje);
  campo.classList.add("invalido");
  campo.classList.remove("valido");
  span.textContent = mensaje;
  span.classList.add("visible");
};

const limpiarError = (campoID) => {
  const campo = document.querySelector(`#${campoID}`);
  const span = document.querySelector(`#error-${campoID}`);

  campo.setCustomValidity("");
  campo.classList.remove("invalido");
  campo.classList.add("valido");
  span.textContent = "";
  span.classList.remove("visible");
};

const limpiarTodo = () => {
  ["nombre", "email", "password", "confirmar", "telefono"].forEach((id) => limpiarError(id));
};

// Validadores por campo
const validarNombre = () => {
  const campo = document.querySelector("#nombre");

  if (campo.validity.valueMissing) {
    mostrarError("nombre", "El nombre es obligatorio.");
    return false;
  }

  if (campo.validity.tooShort) {
    mostrarError("nombre", `El nombre debe tener al menos ${campo.minLength} caracteres.`);
    return false;
  }

  limpiarError("nombre");
  return true;
};

const validarEmail = () => {
  const campo = document.querySelector("#email");

  if (campo.validity.valueMissing) {
    mostrarError("email", "El correo es obligatorio.");
    return false;
  }

  if (campo.validity.typeMismatch) {
    mostrarError("email", "El formato del correo no es valido.");
    return false;
  }

  limpiarError("email");
  return true;
};

const validarPassword = () => {
  const campo = document.querySelector("#password");

  if (campo.validity.valueMissing) {
    mostrarError("password", "La contrasena es obligatoria.");
    return false;
  }

  if (campo.validity.tooShort) {
    mostrarError("password", "La contrasena debe tener al menos 8 caracteres.");
    return false;
  }

  // Al menos una mayuscula y un numero
  const regex = /^(?=.*[A-Z])(?=.*\d).+$/;
  if (!regex.test(campo.value)) {
    mostrarError("password", "Debe incluir al menos una mayuscula y un numero.");
    return false;
  }

  limpiarError("password");
  return true;
};

const validarConfirmar = () => {
  const password = document.querySelector("#password").value;
  const confirmar = document.querySelector("#confirmar").value;

  if (!confirmar) {
    mostrarError("confirmar", "La confirmacion es obligatoria.");
    return false;
  }

  if (password !== confirmar) {
    mostrarError("confirmar", "Las contrasenas no coinciden.");
    return false;
  }

  limpiarError("confirmar");
  return true;
};

const validarTelefono = () => {
  const campo = document.querySelector("#telefono");

  // Campo opcional: si esta vacio, es valido
  if (campo.value.trim() === "") {
    limpiarError("telefono");
    return true;
  }

  if (campo.validity.patternMismatch) {
    mostrarError("telefono", "Solo digitos, entre 7 y 15 caracteres.");
    return false;
  }

  limpiarError("telefono");
  return true;
};

// Validacion en tiempo real (blur)
document.querySelector("#nombre").addEventListener("blur", validarNombre);
document.querySelector("#email").addEventListener("blur", validarEmail);
document.querySelector("#password").addEventListener("blur", validarPassword);
document.querySelector("#confirmar").addEventListener("blur", validarConfirmar);
document.querySelector("#telefono").addEventListener("blur", validarTelefono);

// Al escribir en confirmar, limpiar el error para feedback inmediato
document.querySelector("#confirmar").addEventListener("input", () => {
  if (document.querySelector("#confirmar").value) {
    limpiarError("confirmar");
  }
});

// Control del submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const tareasValidacion = [
    Promise.resolve(validarNombre()),
    Promise.resolve(validarEmail()),
    Promise.resolve(validarPassword()),
    Promise.resolve(validarConfirmar()),
    Promise.resolve(validarTelefono())
  ];

  const resultados = await Promise.all(tareasValidacion);

  const todoValido = resultados.every((r) => r === true);

  if (todoValido) {
    mensajeExito.classList.remove("oculto");
    mensajeExito.classList.add("visible");

    setTimeout(() => {
      form.reset();
      limpiarTodo();
      mensajeExito.classList.remove("visible");
      mensajeExito.classList.add("oculto");

      const indicador = document.querySelector("#fortaleza");
      if (indicador) {
        indicador.textContent = "";
      }
    }, 2000);
  } else {
    const primerInvalido = form.querySelector(".invalido");
    if (primerInvalido) {
      primerInvalido.focus();
    }
  }
});

// Paso 6: Indicador visual de fortaleza de contrasena
const evaluarFortaleza = (valor) => {
  let puntos = 0;

  if (valor.length >= 8) puntos += 1;
  if (/[A-Z]/.test(valor)) puntos += 1;
  if (/[0-9]/.test(valor)) puntos += 1;
  if (/[^A-Za-z0-9]/.test(valor)) puntos += 1;

  const niveles = ["", "Debil", "Regular", "Buena", "Fuerte"];
  const colores = ["", "#c62828", "#f57f17", "#1565c0", "#2e7d32"];

  return { nivel: niveles[puntos], color: colores[puntos], puntos };
};

const campoPassword = document.querySelector("#password");
campoPassword.addEventListener("input", () => {
  const { nivel, color, puntos } = evaluarFortaleza(campoPassword.value);
  let indicador = document.querySelector("#fortaleza");

  if (!indicador) {
    indicador = document.createElement("span");
    indicador.id = "fortaleza";
    campoPassword.insertAdjacentElement("afterend", indicador);
  }

  indicador.textContent = puntos > 0 ? `Contrasena: ${nivel}` : "";
  indicador.style.color = color;
});
