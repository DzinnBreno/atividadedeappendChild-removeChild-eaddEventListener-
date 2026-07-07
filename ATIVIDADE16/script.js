const criar = document.getElementById("criar");
const galeria = document.getElementById("galeria");

const cores = [
    "red",
    "blue",
    "green",
    "yellow"
];

let indice = 0;

criar.addEventListener("click", function(){

    let quadrado = document.createElement("div");

    quadrado.classList.add("quadrado");

    quadrado.style.backgroundColor = cores[indice];

    galeria.appendChild(quadrado);

    indice++;

    if(indice === cores.length){
        indice = 0;
    }

});