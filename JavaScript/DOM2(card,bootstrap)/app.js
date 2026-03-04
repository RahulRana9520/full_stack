//change the card title to red
let ctitle1 = document.getElementById("firstcardtitle")
ctitle1.style.color="red"

let ctitle2 = document.getElementById("secondcardtitle")
ctitle2.style.color="green"

let ctitle3 = document.getElementById("thirdcardtitle")
ctitle3.style.color="blue"

// css query selector for same output as above
let ctitles=document.querySelector(".card-title")
ctitles[0].style.color="red"
ctitles[1].style.color="green"
ctitles[2].style.color="blue"
console.log(ctitles)