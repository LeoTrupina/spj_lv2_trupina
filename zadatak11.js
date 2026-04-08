import http from 'http';
import fs from 'fs';
var nPort = 8000;
console.log('Pokretanje servera na portu '+nPort);
http.createServer(function(request, response){
response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});

const data = fs.readFileSync("osobe.json", "utf-8");

    const osobe = JSON.parse(data);

    osobe.forEach(function(osoba){
        response.write("Index: " + osoba.index + "\n");
        response.write("Ime: " + osoba.name + "\n");
        response.write("Godine: " + osoba.age + "\n");
        response.write("Tvrtka: " + (osoba.company) + "\n");
    });


response.end();
}).listen(nPort);
