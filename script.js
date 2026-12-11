let minuti = 40;
let vogliaDiCucinare = true;
if (minuti < 15) {
    let risultato = "Hai poco tempo: mangio un panino veloce";
    document.getElementById("risultato").innerText = risultato;
} else if (minuti <= 40) {
    if (vogliaDiCucinare) {
        let risultato = "Preparo un piatto semplice: pasta o insalata";
        document.getElementById("risultato").innerText = risultato;
    } else {
        let risultato = "Non ho voglia di cucinare: ordino una pizza";
        document.getElementById("risultato").innerText = risultato;
    }
} else {
    let risultato = "Ho tempo: vado al ristorante";
    document.getElementById("risultato").innerText = risultato;
}