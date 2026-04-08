import{ dajSlucajanBroj } from "./slucajanBroj.js"

var i;
var nasumicno;
var aBrojevi = [];
for(i=0; i<200; i++)
{
    nasumicno = dajSlucajanBroj(150, 1500);
    console.log(nasumicno);
    aBrojevi.push(nasumicno);
}

var najmanji = aBrojevi[0];
var najveci = aBrojevi[0];

aBrojevi.forEach(function(provjera){
    if(najmanji>provjera)
    {
        najmanji = provjera;
    }

    if(najveci<provjera)
    {
        najveci = provjera;
    }
});
console.log("Najveći: " + najveci);
console.log("Najmanji: " + najmanji);