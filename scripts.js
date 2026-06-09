
const bigContainer = document.querySelector(".container")

for(let i = 0; i < 16; i++){
    const columnContainer = document.createElement("div");
    columnContainer.classList.toggle("columnContainer");
    // do it again for the row divs
    for(let j = 0; j < 16; j++ ){
        const rowContainer = document.createElement("div");
        rowContainer.classList.toggle("rowContainer");
        columnContainer.appendChild(rowContainer);
    }
    bigContainer.appendChild(columnContainer);


}

const rowDiv = document.querySelectorAll(".rowContainer");
rowDiv.forEach((div) => {
    div.addEventListener("mouseover", ()=> {
        div.classList.toggle("hovered");
    })
})

// for now make the addeventlistener return a prompt that outputs the number of boxes inside container div
// turn the for thing into a function
// it will be called once when page loads
// but it shall be called again once this size is entered
const button = document.querySelector("button");
let newSize = 16;
button.addEventListener("click", (event)=>{
    newSize = prompt("Enter new size on the box below! (max 100)", 16);
    if (newSize < 100) {
        alert("ok wait");
    } else {
        alert("no cant do buddy");
        return;
    }
})


