const paragrafo = document.querySelector("#texto");



console.log(paragrafo);


const input = document.querySelector("#input-week");

console.log(input);


const botaoenviar = document.querySelector("#botao");


console.log(botaoenviar);




botaoenviar.addEventListener("click",() => {
   alterar(input.value);
});




function alterar (valorinformado) {
    
    

    if ( valorinformado == 1) {
    paragrafo.textContent = " Segunda";
paragrafo.style.color = "green";
    } else if ( valorinformado == 2 ) {
paragrafo.style.color = "green";
    paragrafo.textContent = "Terça";
    } else if ( valorinformado == 3 ) {
paragrafo.style.color = "green";
    paragrafo.textContent = "Quarta";
    } else  if ( valorinformado == 4 ) {
paragrafo.style.color = "green";
    paragrafo.textContent = "Quinta";
    } else if ( valorinformado == 5 ) {
paragrafo.style.color = "green";
    paragrafo.textContent = "Sexta";
    } else if ( valorinformado == 6 ) {
paragrafo.style.color = "red";
    paragrafo.textContent = "Sábado";
    } else  if ( valorinformado == 7 ) {
paragrafo.style.color = "red";
    paragrafo.textContent = "Domingo";

    } else {
    paragrafo.textContent = "Digite um numero de 1 até 7";
    }

}
