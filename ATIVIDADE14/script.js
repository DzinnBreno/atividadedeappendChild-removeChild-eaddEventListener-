const criar = document.getElementById("criar");
const area = document.getElementById("area");

let contador = 1;

criar.addEventListener("click", function(){

    let botao = document.createElement("button");

    botao.textContent = "Botão " + contador;

    area.appendChild(botao);

    contador++;

});