
let P1 = new Promise((resolve, reject)=>{
    console.log("promise is pending");

    setTimeout(()=>{
        console.log("I am a promise and i am rejected");
        // resolve(true);
        reject(new Error("I am an error"))
    },5000)
});

let P2 = new Promise((resolve, reject)=>{
    console.log("promise is pending");

    setTimeout(()=>{
        console.log("I am a promise and i am fullfill");
        resolve(true);
    },5000)
});

//To get the value
P2.then((value)=>{
    console.log(value)
})

//To catch the error
P1.catch((error)=>{
    console.log("some error accurred in P2")
})

//second way to catch error
P1.then((value)=>{
    console.log(value)
},(error)=>{
    console.log(value)
})
