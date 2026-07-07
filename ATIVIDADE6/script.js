const nome = document.getElementById("nome");
const cadastrar = document.getElementById("cadastrar");
const lista = document.getElementById("lista");

cadastrar.addEventListener("click", function(){

    if(nome.value !== ""){

        let li = document.createElement("li");

        li.textContent = nome.value;

        lista.appendChild(li);

        nome.value = "";

    }

});