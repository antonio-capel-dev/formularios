const form = document.getElementById('wizard'); //capturo el formulario
const btnNext = document.querySelector('.btn-next');//capturo los botones
const btnPrev = document.querySelector(".btn-prev");
const progessBar = document.querySelectorAll(".multisteps-form__progress");
const panels = document.querySelectorAll(".multisteps-form__panel")
const progressFill = document.querySelector(".progress-bar__fill");
const progressText = document.querySelector(".wizard-progress span");
const progressBtns = document.querySelectorAll("multisteps-form__progress-btn");

let currentSteps = 0;
const totalSteps = panels.length;

function render(step) {
    panels.forEach(panel => panel.classList.remove("js-active"));
    panels[step].classList.add("js-active");
}

function actualizarFormulario(index) {
    panels.forEach((panel) => {
        panel.classList.remove("js-active");
        if (panels[index]) {
            panels[index].classList.add("js-active");
        }
    })
}
    function actualizarBotonProgreso(step) {
        progressBtns.forEach((btn, index) => {
            btn.classList.remove("js-active");

            if (index === step) {
                btn.classList.add("js-active");
            }
 
        const icono = btn.querySelector(".step-icon, step-number, .material-symbols-outlined");

        if (index < step) {
            if (icono.classList.contains("material-symbols-outlined")) {
                icono.textContent = "check_circle";
            } else {
                icono.textContent = "✓"
                icono.className ="step-icon"
            }
        } else if (index === step) {
            if (icono.classList.contains("material-symbols-outlines")) {
                icono.textContent = "check_circle";
            } else {
                icono.textContent = "✓";
                icono.className = "step-icon";
            }
        } else {
            if (icono.classList.contains("material-symbols-outlined")) {
                icono.textContent = `counter_${index}`;
            } else {
                icono.textContent = index + 1;
                icono.className = "step-number";
            }
        }
        }
    )};

    function validarElPaso() {
        const currentPanel = panels[currentSteps];
        const inputsRequeridos = currentPanel.querySelectorAll("[required]");

        let banderin = true;

        inputsRequeridos.forEach((input) => {
            inputsRequeridos.style.borderColor = "";

            if (!inputsRequeridos.values.trim()) {
                banderin = true;
            }
        })
    }

btnNext.addEventListener("click", function () {

})