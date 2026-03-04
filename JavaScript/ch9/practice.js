//q->1)write a program to load a javaScript file in a browser using promises. use then() to display an alert when the load is complete

// const loadScript =async (src)=>{
//     return new Promise((resolve, reject)=>{
//         let script = document.createElement("script")
//         script.src=src
//         script.onload=()=>{
//             resolve(src+"Done success")
//         }
//         document.head.append(script)
//     })
// }
//// q-> 1 answer
// let a = loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js");
// a.then((value)=>{
//     console.log(value)
// })

// *************************************************************************************************************************

// q->2) write the same program from previous question and use async / await syntax

// const main2=async()=>{
//     console.log(new Date().getMilliseconds())
//     let a = await loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js");
//     console.log(a)
//     console.log(new Date().getMilliseconds())
    
// }
// main2()

// *************************************************************************************************************************

//q->3) create a promise which rejects after 3 seconds use an async await to get its value , use a try catch to handle its error
// let p =()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             reject(new Error("please this is not acceptable"))
//         },3000)
//     })
// }

// let a = async()=>{
//     try{
//         let c=await p()
//         console.log(c)
//     }
//     catch(err){
//         console.log("This error has been handled")
//     }  
// }
// a()

// *************************************************************************************************************************

//q->4 write a program using promise.all() inside an async / await to await 3 promise compare its restults with case where we await these promises one by one

let p1 = async ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            resolve(10)
        }, 3000);
    })
}

let p2 = async ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            resolve(20)
        }, 2000);
    })
}

let p3 = async ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            resolve(30)
        }, 4000);
    })
}

const run =async ()=>{
    console.time("run")
    // let a1 = await p1()
    // let a2 = await p2()
    // let a3 = await p3()
    // console.log(a1,a2,a3)           //time taken 9sec

    let a1 = p1()
    let a2 = p2()
    let a3 = p3()
    let a1a2a3 = await Promise.all([a1,a2,a3])   // time taken 4sec (here all works do parally)
    console.log(a1a2a3)
    console.timeEnd("run")
}

run()