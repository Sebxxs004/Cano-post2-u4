# Registro de Usuario - U4

Formulario de registro con validacion del lado del cliente usando HTML5, CSS y JavaScript.

## Archivos

- `index.html`: estructura del formulario.
- `styles.css`: estilos visuales y estados de validacion.
- `validacion.js`: validaciones por campo, validacion en blur, control de submit e indicador de fortaleza.

## Tecnologias usadas

- HTML5 con Constraint Validation API (`validity`, `required`, `minlength`, `type`, `pattern`).
- CSS3 para feedback visual de campos validos e invalidos.
- JavaScript ES6 (arrow functions, template literals, destructuring, `Promise.all`, `setCustomValidity`).

## Como ejecutar

1. Abrir `index.html` en Google Chrome.
2. Probar los checkpoints del laboratorio:
   - Submit vacio muestra errores por campo.
   - Blur valida en tiempo real.
   - Submit correcto muestra mensaje de exito y limpia el formulario en 2 segundos.
   - Campo de contrasena muestra nivel de fortaleza en vivo.

## Checkpoints cubiertos

- Checkpoint 1: errores especificos por campo en submit vacio.
- Checkpoint 2: validacion en tiempo real en evento `blur`.
- Checkpoint 3: exito en formulario valido, limpieza automatica y foco al primer invalido.
- Checkpoint 4: indicador dinamico de fortaleza de contrasena.

## Evidencias sugeridas para la entrega

- Captura del Checkpoint 1 (errores por campo).
- Captura del Checkpoint 2 (feedback en tiempo real).
- Captura del Checkpoint 3 (mensaje de exito).
- Captura del Checkpoint 4 (fortaleza de contrasena).

Puedes guardar las capturas en una carpeta `capturas/` y enlazarlas aqui para cerrar completamente el criterio de documentacion de la rubrica.
