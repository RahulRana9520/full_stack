let p1 =new Promise ((resolve, reject)=>{
    setTimeout(()=>{
        // alert ("Hey i am not resolved")
        resolve(1);
    },2000)
})
//this is multiple handler consept not a chain promise
p1.then(()=>{
    console.log("congratulation this promise is now resolved")
})

p1.then(()=>{
    console.log("Hurray")
})