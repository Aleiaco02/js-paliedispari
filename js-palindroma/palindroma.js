// utente inserisce la parola 
const userWord = prompt("inserisci una parola");

// imposto la funzione
function palindromo(word) {

    // come prima cosa faccio in modo che la parola dell'utente sia tutta in minuscolo per evitare problemi quindi creo una variabile ed assegno il valore della parola inserita dall'utente
    let cleanWord = word.toLowerCase().split(' ').join('');

    // dopo creo una varibaile dove scompongo la parola in un array la inverto e la ricompogo in modo da avere la parola al contrario 
    let reversedWord = cleanWord.split("").reverse().join("");
    
    // e infine controllo se la parola inserita dall'utente è uguale a quella invertita mi ritorna vero altrimenti falso
    if (cleanWord === reversedWord) {
        alert(word + " è un polindromo");
        return true;
        
    } else {
        alert(word + " non è un polindromo");
        return false;
    }
}

palindromo(userWord)