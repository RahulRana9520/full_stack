try{
    let age = prompt("Enter your age")
    age=Number.parseInt(age)
    if(age>150){
        throw new ReferenceError("this is probably not true")
    }
}catch(error){
    console.log(error.name)
    console.log(error.message)
    console.log(error.stack)
}

console.log("The script is still running")

//for more (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)