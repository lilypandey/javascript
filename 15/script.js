const b = document.getElementById('s');
const u = document.getElementById('i');

async function getData(city) {
    const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=9a8a9b7c066742a1a2185754251010&q=${city}&aqi=yes`)
    return await promise.json()
}
b.addEventListener('click', async()=>{
    const value = u.value;
    const r = await getData(value);
    console.log(r);
})