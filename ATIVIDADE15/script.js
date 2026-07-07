const botao = document.getElementById("numero");
const lista = document.getElementById("lista");

let contador = 1;

botao.addEventListener("click", function(){

    let p = document.createElement("p");

    p.textContent = contador;

    lista.appendChild(p);

    contador++;

});