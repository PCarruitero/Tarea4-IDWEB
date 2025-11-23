const regexLetras = /^[A-Za-z]+$/;
const regexNumeros = /^\d+$/;
const regexDni = /^\d{8}$/;
const regexCelular = /^9\d{8}$/;
const regexPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*_-]).{8,}$/;
function validar(inputId, regex, respId) {
    const valor = document.getElementById(inputId).value;
    const resp = document.getElementById(respId);

    if (regex.test(valor)) {
        resp.textContent = "✔ Válido";
        resp.className = "ok";
    } else {
        resp.textContent = "✘ Inválido";
        resp.className = "error";
    }
}
document.getElementById("soloLetras").addEventListener("input", () =>
    validar("soloLetras", regexLetras, "respLetras")
);
document.getElementById("soloNumeros").addEventListener("input", () =>
    validar("soloNumeros", regexNumeros, "respNumeros")
);
document.getElementById("dni").addEventListener("input", () =>
    validar("dni", regexDni, "respDni")
);
document.getElementById("celular").addEventListener("input", () =>
    validar("celular", regexCelular, "respCelular")
);
document.getElementById("password").addEventListener("input", () =>
    validar("password", regexPassword, "respPass")
);