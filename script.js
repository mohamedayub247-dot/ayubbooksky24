//opening and closing of popupbox

var overlay = document.querySelector(".overlay")
var popupbox = document.querySelector(".popupbox")
var btn = document.querySelector(".add-button")
var Btn = document.getElementById("cance")

btn.addEventListener("click",function(){
    overlay.style.display = "block"
    popupbox.style.display = "block"

})
Btn.addEventListener("click",function(event){
    event.preventDefault()
    overlay.style.display = "none"
    popupbox.style.display = "none"
})

var add = document.getElementById("add-book")
var title = document.getElementById("one")
var author = document.getElementById("two")
var para = document.getElementById("book")
var container = document.querySelector(".container")

add.addEventListener("click",function(){
    event.preventDefault()
    var divide = document.createElement("div")
    divide.setAttribute("class","book-container")
    divide.innerHTML = `<h2>${title.value}</h2><h5>${two.value}</h5>
            <p>${book.value}</p>
            <button onclick="remo(event)">Delete</button>`
    container.append(divide)
    overlay.style.display = "none"
    popupbox.style.display = "none"
})
function remo(event)
    {
        event.target.parentElement.remove()
    }