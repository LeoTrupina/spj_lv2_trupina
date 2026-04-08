import http from 'http';
import{ dajSlucajanBroj } from "./slucajanBroj.js"
var nPort = 8000;
console.log('Pokretanje servera na portu '+nPort);
http.createServer(function(request, response){
response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});

var i;
var nasumicno;
var aBrojevi = [];
for(i=0; i<10; i++)
{
    nasumicno = dajSlucajanBroj(10, 100);
    aBrojevi.push(String(nasumicno) + "\n");
}

aBrojevi.forEach(function (ispis){
    response.write(ispis);
});

response.end();
}).listen(nPort);
