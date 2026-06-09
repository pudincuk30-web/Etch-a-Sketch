
const bigContainer = document.querySelector(".container")
let newSize = 16;
function setCanvas(size){
    for(let i = 0; i < size; i++){
        const columnContainer = document.createElement("div");
        columnContainer.classList.toggle("columnContainer");
        // do it again for the row divs
        for(let j = 0; j < size; j++ ){
            const rowContainer = document.createElement("div");
            rowContainer.classList.toggle("rowContainer");
            columnContainer.appendChild(rowContainer);
        }
        bigContainer.appendChild(columnContainer);
    }
}
setCanvas(newSize);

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
button.addEventListener("click", (event)=>{
    newSize = prompt("Enter new size on the box below! (max 100)", 16);
    if (newSize < 100) {
        alert("ok wait");
    } else {
        alert("no cant do buddy");
        return;
    }
})


