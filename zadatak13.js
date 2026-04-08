import{ dajSlucajanBroj } from "./slucajanBroj.js"

var i;
var nasumicno;
var aBrojevi = [];
for(i=0; i<30; i++)
{
    nasumicno = dajSlucajanBroj(10, 200);
    aBrojevi.push(nasumicno);
}

for (var i = 0; i < aBrojevi.length; i++) {
        for (var j = 0; j < (aBrojevi.length - i - 1); j++) {
            if (aBrojevi[j] > aBrojevi[j + 1]) {
                var privremena = aBrojevi[j];
                aBrojevi[j] = aBrojevi[j + 1];
                aBrojevi[j + 1] = privremena;
            }
        }
    }
console.log(aBrojevi);