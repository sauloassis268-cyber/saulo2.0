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


function alterar (valorinformado) {
    if (valorinformado === "") {
        paragrafo.textContent = "Digite uma idade.";
        return;
    }
    if (valorinformado <= 12) {

        paragrafo.textContent = "Você é uma criança.";
         paragrafo.style.color = "red";
    } else if (valorinformado >= 13 && valorinformado < 18) {
        paragrafo.textContent = "Você é um adolescente."; 
         paragrafo.style.color = "orange";  
    } else {
        paragrafo.textContent = "Você é um adulto.";
         paragrafo.style.color = "green";
    } 
}
