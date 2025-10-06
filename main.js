// let card = document.getElementById('card')
// let lod = document.getElementById('lod')
// let overlay = document.querySelector('.overlay')

// function searchTemp(city){
//     let request = new XMLHttpRequest()
//     request.addEventListener('readystatechange', ()=>{

//         lod.classList.remove('hidden')
//         overlay.classList.remove('hidden')

//         if(request.readyState == 4){
//         console.log(request.responseText);
//         let data = JSON.parse(request.responseText)

//         // console.log(data);
//         let temp = Math.floor(data.main.temp)
//         lod.classList.add('hidden')
//         overlay.classList.add('hidden')

        
        // card.innerHTML = `
        // <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
        // <h2>${data.name}</h2>
        // <h1>${temp}℃</h1>
        // `
        
        
//     }
//     })
//     request.open('GET',`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=78a15f10f4241ca92580be75b390a15e&units=metric`)
//     request.send()
// // }



let card =document.getElementById('card')
let lod =document.getElementById('lod')

function searchTemp(city){
    let request = new XMLHttpRequest() 
    lod.classList.remove('hidden') 
    request.addEventListener('readystatechange', ()=>{
        if(request.readyState==4){
            console.log(request.responseText);
           let data= JSON.parse(request.responseText);
            console.log(request.responseText);
            lod.classList.add('hidden')
            

            let temp = Math.floor(data.main.temp)





        card.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
        <h1>${temp}℃</h1>
        <h2>${data.name}</h2>
        `
        
        }  
    })

request.open('GET',`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8381bde3b01a162ed81d52c0f43bb07d&units=metric`)
request.send()



}