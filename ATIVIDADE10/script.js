const botao = document.getElementById("emoji");
const painel = document.getElementById("painel");

botao.addEventListener("click", function(){

    let span = document.createElement("span");

    span.textContent = "😀";

    painel.appendChild(span);

});