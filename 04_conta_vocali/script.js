/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';

// Dichiara la funzione qui.

const contaVocali = str => str.toLowerCase().split('').filter(c => ['a', 'e', 'i', 'o', 'u'].includes(c)).length;

// Invoca la funzione qui e stampa il risultato in console

console.log("Le vocali sono: ", contaVocali(word));

//Risultato atteso se si passa 'javascript': 3 (a, a, i)