const nome = document.getElementById("nome");
const cadastrar = document.getElementById("cadastrar");
const remover = document.getElementById("remover");
const lista = document.getElementById("lista");

cadastrar.addEventListener("click", function(){

    if(nome.value !== ""){

        let li = document.createElement("li");

        li.textContent = nome.value;

        lista.appendChild(li);

        nome.value = "";

    }

});

remover.addEventListener("click", function(){

    if(lista.lastChild){

        lista.removeChild(lista.lastChild);

    }

});