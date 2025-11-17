const button = document.getElementById('click');
const input = document.getElementById('name');
const user = document.getElementById('username')

button.addEventListener('click', ()=>{
    const value = input.value
    localStorage.setItem('name', value);
    //user.innerText = value;
    location.reload();
})

window.addEventListener('load',()=>{
    const v = localStorage.getItem('name')
    user.innerText = v;
})