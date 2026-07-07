const botao = document.getElementById("btnMensagem");
const mensagens = document.getElementById("mensagens");

botao.addEventListener("click", function(){

    let p = document.createElement("p");
    p.textContent = "Bem-vindo ao sistema!";

    mensagens.appendChild(p);

});