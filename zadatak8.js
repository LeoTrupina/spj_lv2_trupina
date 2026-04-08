import { dajSlucajanBroj } from "./slucajanBroj.js"

var i;
var nasumicno;
var aBrojevi = [];
for(i = 0; i < 50; i++)
{
    nasumicno = dajSlucajanBroj(1, 20);
    console.log(nasumicno);
    aBrojevi.push(nasumicno);
}

var jedinstveni = [];

for(i = 0; i < aBrojevi.length; i++)
{
    if(aBrojevi.indexOf(aBrojevi[i]) === aBrojevi.lastIndexOf(aBrojevi[i]))
    {
        jedinstveni.push(aBrojevi[i]);
    }
}

console.log("Brojevi koji se pojavljuju samo jednom:");
console.log(jedinstveni);