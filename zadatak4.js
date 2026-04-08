var brojbrojeva;
var jedan = 1;
var suma = 0;
for(brojbrojeva = 0; brojbrojeva<100; brojbrojeva++)
{
    suma += jedan;
    jedan += 2;
}
console.log("Suma prvih 100 neparnih brojeva je: " + suma);
