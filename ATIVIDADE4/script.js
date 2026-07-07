const produto = document.getElementById("produto");
const botao = document.getElementById("adicionarProduto");
const lista = document.getElementById("lista");

botao.addEventListener("click", function(){

    if(produto.value != ""){

        let li = document.createElement("li");

        li.textContent = produto.value;

        lista.appendChild(li);

        produto.value = "";

    }

});