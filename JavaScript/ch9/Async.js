async function harry(){
    let DelhiWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("27 deg")
        },2000)
    })
    
    let BanglorWeather = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("21 deg")
        },5000)
    })

    // DelhiWeather.then(alert)
    // BanglorWeather.then(alert)
    console.log("Fetching Delhi weather please wait...")
    let delhiW = await DelhiWeather
    console.log("Fetched Delhi weather:"+delhiW)
    console.log("Fetched Banglore weather please wait...")
    let banglorW = await BanglorWeather
    console.log("Fetched Banglore Weather:"+banglorW)
    return [delhiW,banglorW]
}
console.log("welcome to weather control room")
let a = harry()
a.then((value)=>{
    console.log(value)
}) 
