const criar = document.getElementById("criar");
const remover = document.getElementById("remover");
const area = document.getElementById("area");

criar.addEventListener("click", function(){

    let quadrado = document.createElement("div");
    quadrado.classList.add("quadrado");

    area.appendChild(quadrado);

});

remover.addEventListener("click", function(){

    if(area.lastChild){
        area.removeChild(area.lastChild);
    }

});