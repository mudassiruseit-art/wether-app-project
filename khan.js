 const button = document.getElementById("btn");
 const input = document.getElementById("cliclin");
 const cityname = document.getElementById('city-name')
 const citytime = document.getElementById('city-time')
 const citytemp = document.getElementById('city-temp')

 async function getdata(cityname) {
   const promise = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=cde3347f3ba1401ba6390248260304&q=${cityname}&aqi=yes`
        
    );
   
    return await promise.json()
 }
 button.addEventListener("click", async () =>{
    const value = input.value;
    const result =  await getdata(value);
    cityname.innerText = `${result.location.name},  ${result.location.region}, ${result.location.country}`
    citytime.innerText = result.location.localtime;
    citytemp.innerText = result.current.temp_c;
});

//https://api.weatherapi.com/v1/current.json?key=cde3347f3ba1401ba6390248260304&q=London&aqi=yes

