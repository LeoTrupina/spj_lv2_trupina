var aPolje1 = [1, 4, 7, 8, 9, 12, 16, 18, 22, 24, 25];
var aPolje2 = [2, 3, 4, 7, 8, 11, 13, 15, 17, 18, 22, 23];

var zajednicki = [];
var i;
for(i=0; i<aPolje2.length; i++)
{
    if(aPolje1.includes(aPolje2[i]))
    {
        zajednicki.push(aPolje2[i]);
    }
}

console.log(zajednicki);
