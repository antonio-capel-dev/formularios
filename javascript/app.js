/**
 * 🎓 EXPLICACIÓN PARA EL EXAMEN:
 * Este archivo controla la LÓGICA del formulario (el cerebro).
 * 
 * Conceptos clave que debes saber:
 * 1. DOM (Document Object Model): Es la estructura HTML vista desde JS. Usamos 'document.querySelector' para agarrar elementos.
 * 2. Event Listeners: Son "orejas" que esperan a que pase algo (clic, escribir, tecla presionada).
 * 3. Arrays y Bucles: 'querySelectorAll' nos da una lista (NodeList) y usamos '.forEach' para recorrerla (ej: para los botones de arriba).
 * 4. CSS Classes: Usamos '.classList.add' y '.remove' para cambiar estilos dinámicamente (mostrar/ocultar pasos).
 */

// ========================================
// 1. SELECCIÓN DE ELEMENTOS (VARIABLES)
// ========================================
// Aquí "agarramos" los elementos del HTML para poder manipularlos con JS.
const form = document.getElementById("wizard");
const btnNext = document.querySelector(".btn-next"); // Botón Siguiente
const btnPrev = document.querySelector(".btn-prev"); // Botón Atrás

// querySelectorAll devuelve una LISTA de todos los elementos que coincidan
const progressBtns = document.querySelectorAll(".multisteps-form__progress-btn"); // Los pasos de arriba (1, 2, 3...)
const panels = document.querySelectorAll(".multisteps-form__panel"); // Los paneles del formulario

const progressFill = document.querySelector(".progress-bar__fill"); // La barrita azul de progreso
const progressText = document.querySelector(".wizard-progress span"); // El texto "1 of 5 Completed"

// Variables de estado (memoria del programa)
let currentStep = 0; // Guardamos en qué paso estamos (empieza en 0, que es el paso 1)
const totalSteps = progressBtns.length; // JS cuenta automáticamente cuántos botones hay (5)

// ========================================
// 2. FUNCIÓN PRINCIPAL: MOSTRAR PASO
// ========================================
/* Esta es la función más importante. Se encarga de actualizar TODO cuando cambiamos de paso.
   Recibe 'stepIndex' que es el número del paso al que queremos ir (0, 1, 2, 3 o 4). */
function showStep(stepIndex) {
  
  // A. OCULTAR TODOS LOS PANELES
  // Recorremos todos los paneles y les quitamos la clase 'js-active' para que se oculten.
  panels.forEach((panel) => {
    panel.classList.remove("js-active");
  });

  // B. MOSTRAR EL PANEL ACTUAL
  // Al panel que corresponde al 'stepIndex' le ponemos la clase 'js-active' para que se vea.
  if (panels[stepIndex]) {
    panels[stepIndex].classList.add("js-active");
  }

  // C. LLAMAR A OTRAS FUNCIONES HELPER (AYUDANTES)
  // Es buena práctica dividir el código en funciones pequeñas que hagan una sola cosa.
  updateProgressButtons(stepIndex); // Actualiza los círculos de arriba
  updateProgressBar(stepIndex);     // Actualiza la barra azul
  updateProgressText(stepIndex);    // Actualiza el texto "X of 5"
  updateNavigationButtons(stepIndex); // Actualiza los botones Back/Next

  // D. EFECTO VISUAL
  // Hacemos scroll suave hacia arriba para que el usuario vea el principio del formulario.
  document.querySelector(".wrapper").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

// ========================================
// 3. ACTUALIZAR CÍRCULOS DE ARRIBA
// ========================================
function updateProgressButtons(stepIndex) {
  progressBtns.forEach((btn, index) => {
    // index es el número del botón que estamos revisando en el bucle (0, 1, 2...)
    
    // Limpiamos la clase activa de todos primero
    btn.classList.remove("js-active");

    // Si este botón coincide con el paso actual, lo marcamos como activo
    if (index === stepIndex) {
      btn.classList.add("js-active");
    }

    // Lógica para los iconos (✓ o número)
    const icon = btn.querySelector(".step-icon, step-number, .material-symbols-outlined");

    if (index < stepIndex) {
      // PASADO: Si el paso ya lo completamos (index es menor que stepIndex)
      // Cambiamos el número por un check (✓)
      if (icon.classList.contains("material-symbols-outlined")) {
        icon.textContent = "check_circle"; // Icono de Google Fonts
      } else {
        icon.textContent = "✓";
        icon.className = "step-icon"; // Clase para estilo de check
      }
    } else if (index === stepIndex) {
      // PRESENTE: Estamos aquí
      if (icon.classList.contains("material-symbols-outlined")) {
        icon.textContent = "check_circle";
      } else {
        icon.textContent = "✓";
        icon.className = "step-icon";
      }
    } else {
      // FUTURO: Pasos que aún no tocamos
      // Restauramos el número original
      if (icon.classList.contains("material-symbols-outlined")) {
        icon.textContent = `counter_${index}`; // Icono genérico (opcional)
      } else {
        icon.textContent = index + 1; // Volvemos a poner 1, 2, 3...
        icon.className = "step-number";
      }
    }
  });
}

// ========================================
// 4. ACTUALIZAR BARRA DE PROGRESO
// ========================================
function updateProgressBar(stepIndex) {
  // Matemáticas simples: (paso actual + 1) / total * 100
  // Ejemplo: Paso 0 (1/5) = 20%
  const percentage = ((stepIndex + 1) / totalSteps) * 100;
  
  if (progressFill) {
    // Cambiamos el ancho CSS dinámicamente
    progressFill.style.width = `${percentage}%`;
  }
}

// ========================================
// 5. ACTUALIZAR TEXTO
// ========================================
function updateProgressText(stepIndex) {
  if (progressText) {
    // Template String (comillas invertidas `): permite meter variables dentro con ${}
    progressText.textContent = `${stepIndex + 1} of ${totalSteps} Completed`;
  }
}

// ========================================
// 6. CONTROLAR BOTONES (BACK / NEXT)
// ========================================
function updateNavigationButtons(stepIndex) {
  // A. Botón BACK (Atrás)
  if (stepIndex === 0) {
    // Si estamos en el primer paso, NO podemos volver atrás.
    btnPrev.disabled = true;       // Deshabilita el clic
    btnPrev.style.opacity = "0.5"; // Lo pone medio transparente (visual)
    btnPrev.style.cursor = "not-allowed"; // Pone el cursor de prohibido
  } else {
    // En cualquier otro paso, SÍ podemos volver.
    btnPrev.disabled = false;
    btnPrev.style.opacity = "1";
    btnPrev.style.cursor = "pointer";
  }

  // B. Botón NEXT (Siguiente/Submit)
  if (stepIndex === totalSteps - 1) {
    // Si estamos en el ÚLTIMO paso (el 4, porque empezamos en 0)
    btnNext.textContent = "SUBMIT"; // Cambiamos texto a Enviar
    
    // Si usamos icono, lo cambiamos a un check
    const icon = btnNext.querySelector(".material-symbols-outlined");
    if (icon) icon.textContent = "check";
  } else {
    // Si NO es el último paso
    btnNext.textContent = "NEXT";
    const icon = btnNext.querySelector(".material-symbols-outlined");
    if (icon) {
        icon.textContent = "arrow_forward";
        btnNext.appendChild(icon); // Aseguramos que el icono esté al final
    }
  }
}

// ========================================
// 7. VALIDACIÓN DE FORMULARIO
// ========================================
/* Antes de avanzar, comprobamos que los campos obligatorios ('required') estén llenos. */
function validateCurrentStep() {
  const currentPanel = panels[currentStep]; // Solo miramos el panel visible
  const requiredInputs = currentPanel.querySelectorAll("[required]"); // Buscamos inputs obligatorios
  let isValid = true; // Asumimos que todo está bien al principio

  requiredInputs.forEach((input) => {
    // Limpiamos errores previos (borde rojo)
    input.style.borderColor = "";

    // A. Validar si está vacío (.trim() quita espacios en blanco al inicio y final)
    if (!input.value.trim()) {
      isValid = false; // ¡Error encontrado!
      input.style.borderColor = "#dc3545"; // Ponemos borde rojo
      
      // Añadimos una animación de "sacudida" (clase 'shake' en CSS)
      input.classList.add("shake");
      setTimeout(() => input.classList.remove("shake"), 500); // Quitamos la clase a los 0.5s
    }

    // B. Validación extra para emails (Regex)
    // Esto verifica que tenga formato "algo@algo.com"
    if (input.type === "email" && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        input.style.borderColor = "#dc3545";
      }
    }
    
    // C. Si todo está bien, ponemos VERDE
    if (input.style.borderColor !== "rgb(220, 53, 69)" && input.style.borderColor !== "#dc3545") {
         // Verificamos de nuevo si estaba vacío para no poner verde un campo vacío no tocado 
         // pero como requiredInputs solo tiene required, si llega aquí es que tiene valor (por el check previo del trim)
         if (input.value.trim()) {
             input.style.borderColor = "#4caf50";
         }
    }
  });

  return isValid; // Devolvemos true si todo está bien, false si falló algo
}

// ========================================
// 8. EVENT LISTENERS (ESCUCHAR CLICS)
// ========================================

// Click en botón NEXT
btnNext.addEventListener("click", function () {
  // 1. Validar campos antes de avanzar
  if (!validateCurrentStep()) {
    return; // Si no es válido, "return" detiene la función aquí. No avanza.
  }

  // 2. Si es valido...
  if (currentStep === totalSteps - 1) {
    // Si estamos en el último paso -> ENVIAR FORMULARIO
    handleFormSubmit();
  } else {
    // Si no -> POSICIÓN + 1 (Siguiente paso)
    currentStep++;
    showStep(currentStep); // Actualizamos la vista
  }
});

// ========================================
// 8.1 EVENT LISTENERS PARA VALIDACIÓN EN TIEMPO REAL
// ========================================
/* Profe, esto es para el Punto Extra de UX:
   En lugar de esperar a dar click en Next, voy comprobando si lo que escriben está bien
   mientras escriben ('input') o cuando salen del campo ('blur').
   Si está bien -> VERDE. Si está mal -> ROJO. */
const allInputs = document.querySelectorAll(".form-control[required]");

allInputs.forEach((input) => {
  input.addEventListener("input", function() {
    validateSingleInput(input);
  });
  
  // También cuando pierden el foco (blur)
  input.addEventListener("blur", function() {
    validateSingleInput(input);
  });
});

function validateSingleInput(input) {
  let isValid = true;
  
  // A. Validar si está vacío (el .trim() es para que no me cuelen espacios en blanco)
  if (!input.value.trim()) {
    isValid = false;
  }

  // B. Validación extra para emails (con una Expresion Regular que encontré)
  if (input.type === "email" && input.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.value)) {
      isValid = false;
    }
  }

  // Aplicar colores (el feedback visual)
  if (isValid) {
    input.style.borderColor = "#4caf50"; // VERDE = TODO OK
    input.classList.remove("shake");
  } else {
    // Solo ponemos rojo si el usuario ya intentó escribir algo
    if (input.value.trim() !== "") {
        input.style.borderColor = "#dc3545"; // ROJO = ERROR
    } else {
        input.style.borderColor = ""; // Si lo vacían, lo dejo neutro
    }
  }
}

// Click en botón BACK
btnPrev.addEventListener("click", function () {
  if (currentStep > 0) {
    currentStep--; // RESTAMOS 1 al paso
    showStep(currentStep);
  }
});

// Click en los pasos de arriba (Barra de progreso)
progressBtns.forEach((btn, index) => {
  btn.addEventListener("click", function () {
    // Solo permitimos saltar si el paso destino es menor o igual al actual
    // (No puedes saltar al paso 5 si estás en el 1 sin llenar los datos)
    if (index <= currentStep) {
      currentStep = index;
      showStep(currentStep);
    } else {
      alert("Please complete the current step first.");
    }
  });
});

// ========================================
// 9. SIMULACRO DE ENVÍO
// ========================================
function handleFormSubmit() {
  // FormData es una herramienta de JS para recoger datos de <form> fácilmente
  const formData = new FormData(form);
  const data = {};

  // Convertimos FormData a un objeto normal de JS para verlo mejor
  formData.forEach((value, key) => {
    data[key] = value;
  });

  console.log("Datos enviados:", data);

  // Mensaje final
  alert("¡Felicidades! Formulario completado correctamente.\n\nDatos:\n" + JSON.stringify(data, null, 2));
}

// ========================================
// 10. ARRANCAR TODO
// ========================================
// Esperamos a que el HTML cargue completo antes de ejecutar JS
document.addEventListener("DOMContentLoaded", function () {
  showStep(0); // Iniciamos en el paso 0 (el primero)
  console.log("Sistema cargado correctamente");
});

/*
 * TRUCO PARA EL EXAMEN:
 * Si te piden "validar un campo", busca la función validateCurrentStep.
 * Si te piden "añadir un paso", simplemente añade el HTML y la CSS variable totalSteps se adapta sola.
 */
