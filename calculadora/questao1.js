const paragrafo = document.querySelector("#texto");


console.log(paragrafo);
const input = document.querySelector("#input-idade");
console.log(input);

console.log(input);

const botaoenviar = document.querySelector("#botao");

console.log(botaoenviar);

botaoenviar.addEventListener("click",() => {
   alterar(input.value);
});


if (input.value <= 12) {
    if (input.value <= 12) {
        paragrafo.textContent = "Você é uma criança." ; 
    } else if (input.value >= 13 && input.value <= 18) {
        paragrafo.textContent = "Você é um adolescente.";  
    } else {
        paragrafo.textContent = "Você é um adulto."; 
    }   
}
// precisamos fazer a saida agora, para isso vamos criar uma função que vai receber o valor do input e vai fazer a verificação da idade e exibir a mensagem correta no paragrafo.

function alterar (valorinformado) {
    if (valorinformado <= 12) {
        paragrafo.textContent = "Você é uma criança.";
    } else if (valorinformado >= 13 && valorinformado < 18) {
        paragrafo.textContent = "Você é um adolescente.";   
    } else {
        paragrafo.textContent = "Você é um adulto.";
    } 
}


function alterarcortexto (valorinformado) {
    if (valorinformado <= 12) {
        paragrafo.style.color = "red";
    } else if (valorinformado >= 13 && valorinformado < 18) {
        paragrafo.style.color = "orange";   
    } else {
        paragrafo.style.color = "green";
    }  
}