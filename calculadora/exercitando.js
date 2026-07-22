const paragrafo = document.querySelector("#texto");


console.log(paragrafo);



const input = document.querySelector("#input");
console.log(input);

console.log(input);

const botaoalterar = document.querySelector("#botao");

console.log(botao);




botaoalterar.addEventListener("click",() => {
   alterar(input.value);
});

//função

function cumprimentar(name) {
    console.log("Olá, " +name);

}

cumprimentar("Saulo");

function falarfrase () {
    console.log("Olá, tudo bem?");
}
falarfrase();

function alterar (valorinformado) {
      paragrafo.textContent = valorinformado;
}
 //função para exibir a primeira letra do texto digitado no input
const botaoexibir = document.querySelector("#botaoexibir");





botaoexibir.addEventListener("click",() => {
   exibirprimeiraLetra(input.value);
});

function exibirprimeiraLetra(valorinformado) {
    paragrafo.textContent = valorinformado.charAt(0);
}

    

