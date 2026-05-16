const botao = document.querySelector("button");
const resultado = document.querySelector(".resultado h2");

botao.addEventListener("click", function () {

    const peso = parseFloat(document.querySelector("#peso").value);
    const altura = parseFloat(document.querySelector("#altura").value);

    if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)) {
        resultado.innerHTML = "Digite valores válidos!";
        resultado.style.color = "black";
        return;
    }

    let alturaFinal = altura;

    if (altura > 3) {
        alturaFinal = altura / 100;
    }

    const imc = peso / (alturaFinal * alturaFinal);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        resultado.style.color = "orange";
    }

    else if (imc < 25) {
        classificacao = "Peso normal";
        resultado.style.color = "green";
    }

    else if (imc < 30) {
        classificacao = "Sobrepeso";
        resultado.style.color = "blue";
    }

    else {
        classificacao = "Obesidade";
        resultado.style.color = "red";
    }

    resultado.innerHTML = `Seu IMC é: ${imc.toFixed(2)} - ${classificacao}`;

});