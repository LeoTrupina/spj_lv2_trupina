import{ dajSlucajanBroj } from "./slucajanBroj.js"

var i;
var nasumicno;
var aBrojevi = [];
var parni = 0;
var neparni = 0;
for(i=0; i<100; i++)
{
    nasumicno = dajSlucajanBroj(50, 5000);
    console.log(nasumicno);
    if(nasumicno%2==0)
    {
        parni++;
    }
    else
    {
        neparni++;
    }
    aBrojevi.push(nasumicno);
}
console.log("Parnih brojeva: " + parni)
console.log("Neparnih brojeva: " + neparni)
