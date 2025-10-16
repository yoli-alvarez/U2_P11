const lado = document.getElementById("lado");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", function calcular() {
    const valorLado = parseFloat(lado.value);

    if (isNaN(valorLado) || valorLado <= 0) {
        resultado.textContent = "El lado debe ser un número mayor que 0";
        resultado.className = "mensaje-error";
    } else {
        const area = valorLado * valorLado;
        resultado.textContent = `El área del cuadrado es: ${area}`;
        resultado.className = "mensaje-correcto";
    }
});

