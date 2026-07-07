const frases = [
    "Você consegue!",
    "Nunca desista!",
    "Continue estudando!",
    "Seu esforço vale a pena!"
];

const botao = document.getElementById("novaFrase");
const area = document.getElementById("frases");

let indice = 0;

botao.addEventListener("click", function(){

    let p = document.createElement("p");

    p.textContent = frases[indice];

    area.appendChild(p);

    indice++;

    if(indice === frases.length){
        indice = 0;
    }

});