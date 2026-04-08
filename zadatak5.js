var aPolje = [];
var i;
var sedam = 7;
for(i = 0; i<50; i++)
{
    aPolje.push(sedam);
    sedam+=7;
}

var aParniBrojevi = [];
aPolje.forEach(function (parni){
    if(parni%2==0)
    {
        aParniBrojevi.push(parni);
    }
});

aParniBrojevi.forEach(function(ispis){
    console.log(ispis);
});