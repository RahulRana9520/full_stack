let promise = new Promise(function(resolve , reject){
    alert("hello")
    resolve(56)
})

console.log("hello")
setTimeout(function(){
    console.log("Hello in 2 seconds")
},2000)

console.log("My name is " + "Rahul")
console.log(promise)


//Fetch google.com homepage ==>console.log("google.com homepage done")
//Fetch data from the data api
//Fetch pictures from the server
//print downloading
//Rest of the script