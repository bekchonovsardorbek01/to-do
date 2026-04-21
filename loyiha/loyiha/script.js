const  addToList = () => {
    const inputValue = document.querySelector(".input-txt").value,
          list = document.createElement("li");
    if(inputValue.length  >= 3  ){
       list.innerHTML = inputValue + (<span class="edit" onclick="edit(this.parentElement)">
        o'zgartirish
       </span>) ;
       document.querySelector(".list").appendChild(list);
       document.querySelector(".input-txt").value = "";
    } else{
        alert("kamida 3 ta harfli so'z kiriting!");
    
 }
}