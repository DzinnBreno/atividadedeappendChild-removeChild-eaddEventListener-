const tarefa = document.getElementById("tarefa");
const adicionar = document.getElementById("adicionar");
const remover = document.getElementById("remover");
const lista = document.getElementById("lista");

adicionar.addEventListener("click", function(){

    if(tarefa.value !== ""){

        let li = document.createElement("li");

        li.textContent = tarefa.value;

        lista.appendChild(li);

        tarefa.value = "";

    }

});

remover.addEventListener("click", function(){

    if(lista.lastChild){

        lista.removeChild(lista.lastChild);

    }

});