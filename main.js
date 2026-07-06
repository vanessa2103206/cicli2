let sommaDispari = 0;
let conteggioDispari = 0;

console.log("Numeri pari da 1 a 20:");

// Ciclo che controlla tutti i numeri da 1 a 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        // Se il resto della divisione per 2 è 0, il numero è pari
        console.log(i);
    } else {
        // Se c'è un resto, il numero è dispari: lo aggiungiamo alla somma
        sommaDispari += i;
        conteggioDispari++;
    }
}

// Calcolo della media dei numeri dispari
let mediaDispari = sommaDispari / conteggioDispari;

console.log(`La media dei numeri dispari è: ${mediaDispari}`);
