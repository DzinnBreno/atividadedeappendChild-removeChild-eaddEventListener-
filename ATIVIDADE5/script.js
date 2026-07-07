const produto = document.getElementById("produto");
const adicionar = document.getElementById("adicionar");
const remover = document.getElementById("remover");
const lista = document.getElementById("lista");

adicionar.addEventListener("click", function(){

    if(produto.value !== ""){

        let li = document.createElement("li");
        li.textContent = produto.value;

        lista.appendChild(li);

        produto.value = "";
    }

});

remover.addEventListener("click", function(){

    if(lista.lastChild){
        lista.removeChild(lista.lastChild);
    }

});