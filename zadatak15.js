import{ dajSlucajanBroj } from "./slucajanBroj.js"

var i;
var nasumicno;
var aBrojevi = [];
for(i=0; i<3; i++)
{
    nasumicno = dajSlucajanBroj(10, 100);
    console.log(nasumicno);
    aBrojevi.push(nasumicno);
}

var prvi = aBrojevi[0] % 10;
var drugi = aBrojevi[1] % 10;
var treci = aBrojevi[2] % 10;

if (prvi === drugi || prvi === treci || drugi === treci) {
    console.log(true);
}