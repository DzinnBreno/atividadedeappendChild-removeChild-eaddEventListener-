const adicionar = document.getElementById("adicionar");
const remover = document.getElementById("remover");
const mensagens = document.getElementById("mensagens");

adicionar.addEventListener("click", function(){

    let p = document.createElement("p");

    p.textContent = "Nova mensagem";

    mensagens.appendChild(p);

});

remover.addEventListener("click", function(){

    if(mensagens.lastChild){
        mensagens.removeChild(mensagens.lastChild);
    }

});