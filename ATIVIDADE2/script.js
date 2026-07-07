const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

let contador = 1;

botao.addEventListener("click", function(){

    let p = document.createElement("p");

    p.textContent = "Mensagem " + contador;

    lista.appendChild(p);

    contador++;

});