var popup_overlay=document.querySelector(".popup_overlay")
var popup_box=document.querySelector(".popup_box")
var add_popup_button=document.getElementById("add_popup_button")
add_popup_button.addEventListener("click",function(){
    popup_overlay.style.display="block"
    popup_box.style.display="block"
})


var cancel_popup=document.getElementById("cancel_popup")
cancel_popup.addEventListener("click",function(event){
    event.preventDefault()
    popup_overlay.style.display="none"
    popup_box.style.display="none"
})


var container=document.querySelector(".container")
var add_book=document.getElementById("add_book")
var book_title_input=document.getElementById("book_title_input")
var book_author_input=document.getElementById("book_author_input")
var book_description_input=document.getElementById("book_description_input")
add_book.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book_container")
    div.innerHTML=`<h2>${book_title_input.value}</h2>
            <h5>${book_author_input.value}</h5>
            <p>${book_description_input.value}</p>
            <button onclick="deleteBook(event)">Delete</button`
    container.append(div)
    popup_overlay.style.display="none"
    popup_box.style.display="none"
})

function deleteBook(event){
    event.target.parentElement.remove()
}