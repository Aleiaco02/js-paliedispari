// utente sceglie pari o dispari
const sceltaUtente = prompt("scegli: pari o dispari").toLowerCase();

// utente sceglie numero
const numeroUtente = parseInt(prompt("Inserisci un numero da 1 a 5"));

// creo la funzione che fa dare un numero radnom da 1 a 5
function numeroRandom() {
    return Math.floor(Math.random() * 5) + 1;
}

// assegno la funzione al computer
const numeroComputer = numeroRandom();
alert("il computer ha tirato " + numeroComputer);

// dico che la somma è uguale al numero dell'utente più quello del computer
const somma = numeroComputer + numeroUtente;

// imposto la funzione che mi dice se un numero è pari o dispari con num cosi centralizzo la funzione, quindi con gli if imposto il pari o dispari
function pariDispari(num) {
    if (num % 2 === 0) {
        alert("è uscito pari");
        return "pari"
    }
    else {
        alert("è uscito dispari");
        return "dispari"
    }
}

// uso la funzione con la variabile risultato con la somma in modo tale che se la somma del risultato dell'utente piu quello del computer è divisibile per 2 mi da pari altrimenti dispari
let risultato = pariDispari(somma);

// infine con un if dico se la scelta dell'utente è uguale al risultato quindi pari o dispari vince ed esce l'avviso hai vinto altrimenti esce hai perso
if (sceltaUtente === risultato) {
    alert("Complimenti! Hai vinto")
}
else{
    alert("Ha vinto il computer")
}
