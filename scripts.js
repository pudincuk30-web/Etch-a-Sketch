const body = document.querySelector("body");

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
// make the color be randomized everytime
// guess i'll have to make this an inline thing
// make a random number generator for the color

function randomCol(){
    return Math.floor(Math.random() * 255);
}
function makeTrail(){
    const rowDiv = document.querySelectorAll(".rowContainer");
    let opacity = 0.05;
    rowDiv.forEach((div) => {
        div.addEventListener("mouseover", ()=> {
            let color = `rgb(${randomCol()},${randomCol()},${randomCol()})`;
            // make an opacity variable that gets added up by  for every interaction
            div.style.backgroundColor = color;
            div.style.opacity = (opacity += 0.05);
        })
    })
}


setCanvas(newSize);
makeTrail();
