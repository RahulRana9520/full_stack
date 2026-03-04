//syncronous programming
// let a = prompt("What is your name?");
// let b = prompt("what is your age?");
// let c = prompt("what is your favorite color?");
// console.log(a+ " is " + b + " years old and has " + c + " favorite color. ");


//Asynchronous Programming
// console.log("Start")
// setTimeout(function(){
//     console.log("hey I am good")
// },3000)
// console.log("End")


//callbacks
//here is nothing simple function is passed as an argument in another function ;  
function loadScript(src, callback) {
    var script = document.createElement("script");
    script.src = src;
    script.onload = function() {
        console.log("Loaded script with SRC:" + src);
        callback();
    };
    document.body.appendChild(script);
}

function bhello() {
    alert('hello world!');
}
 
function goodmarning() {
    alert('good morning');
}

// Example usage
loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js", bhello);