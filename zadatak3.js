var i;
for(i=0; i<=100; i++)
{
    if(i%5==0)
    {
        console.log("Broj " + i + " je djeljiv sa 5");
    }
    if(i%7==0)
    {
        console.log("Broj " + i + " je djeljiv sa 7");
    }
    if(i%5==0 && i%7==0)
    {
        console.log("Broj " + i + " je djeljiv i sa 5 i sa 7");
    }
}