
const display = document.getElementById("display");
const botoes = document.querySelectorAll(".botoes button");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const valor = botao.textContent;

        if (valor === "C") {
            display.value = "";
        } else if (valor === "=") {
            try {
                const resultado = Function('"use strict"; return (' + display.value + ')')();

                display.value = Number.isFinite(resultado) ? resultado : "Erro";
            } catch {
                display.value = "Erro";
            }
        } else {
            if (display.value === "Erro") {
                display.value = "";
            }

            display.value += valor;
        }
    });
});
