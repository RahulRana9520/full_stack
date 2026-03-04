let p1 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("value 1");
    },1000);
});

let p2 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject(new Error("Error"))
    },2000);
});

let p3 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("value 3");
    },3000);
});
//here we know that all p1,p2,p3 value is update every second so we have to make some different like api promise by comment this
// p1.then((value)=>{
//     console.log(value)
// })
// p2.then((value)=>{
//     console.log(value)
// })
// p3.then((value)=>{
//     console.log(value)
// })

//promise_all api

// let promise_all = Promise.all([p1,p2,p3])       //in this if one promise is reject then it function not work
// let promise_all = Promise.allSettled([p1,p2,p3])  // from this p2 shown as rejected error and other all are fullfill 
// let promise_all = Promise.race([p1,p2,p3])           //for p2 it will through error and ,if we update p1 as 1100sec the p2 is not error then p2 will run and show in screen 
// let promise_all = promise.resolve(6)             //it directle resolve 6 as promise
// let promise_all = promise.reject(new Error("Fuck"))              // it imedetly reject promise with error Fuck
let promise_all = Promise.any([p1,p2,p3])       //only one output it will show-> if p1 1100 sec , p2 error then answer is p3, it will not go for error , go for value 
promise_all.then((value)=>{
    console.log(value)               //[ 'value 1', 'value 2', 'value 3' ]
})