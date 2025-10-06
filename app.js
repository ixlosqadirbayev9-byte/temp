let cityName = document.getElementById('cityName')
// let btn = document.getElementById('btn')
let form = document.querySelector('#form')

form.addEventListener('submit', (e)=>{
    e.preventDefault()
    let val = cityName.value




    searchTemp(val)
})