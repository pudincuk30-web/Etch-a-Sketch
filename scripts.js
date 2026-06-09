const body = document.querySelector("body");
// make it so that bigContainer is made inside the function
// instead of it being there from the start
// create bigcontainer at start of function
// append it at the end

const button = document.querySelector("button");
let newSize = 16;
button.addEventListener("click", (event)=>{
    newSize = prompt("Enter new size on the box below! (max 100)", 16);
    if (newSize <= 100) {
        alert("ok wait");
        const canvasToRemove = document.querySelector(".container");
        body.removeChild(canvasToRemove);
        setCanvas(newSize);
        makeTrail();
        // delete the old canvas, then make a new one
    } else {
        alert("no cant do buddy");
        return;
    }

})

function setCanvas(size){
    const bigContainer = document.createElement("div");
    bigContainer.classList.toggle("container");
    for(let i = 0; i < size; i++){
        const columnContainer = document.createElement("div");
        columnContainer.classList.toggle("columnContainer");
        for(let j = 0; j < size; j++ ){
            const rowContainer = document.createElement("div");
            rowContainer.classList.toggle("rowContainer");
            columnContainer.appendChild(rowContainer);
        }
        bigContainer.appendChild(columnContainer);
    }
    body.append(bigContainer, button);
}
function makeTrail(){
    const rowDiv = document.querySelectorAll(".rowContainer");
    rowDiv.forEach((div) => {
        div.addEventListener("mouseover", ()=> {
            div.classList.toggle("hovered");
        })
    })
}


setCanvas(newSize);
makeTrail();
