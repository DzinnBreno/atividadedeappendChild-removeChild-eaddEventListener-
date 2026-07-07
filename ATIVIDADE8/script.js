const criar = document.getElementById("criar");
const area = document.getElementById("area");

criar.addEventListener("click", function(){

    let quadrado = document.createElement("div");

    quadrado.classList.add("quadrado");

    area.appendChild(quadrado);

});