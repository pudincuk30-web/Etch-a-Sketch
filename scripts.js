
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

    // now i want the grids to be marked black when my mouse hovers over them
    // the color will stay like that
    // check if mouse is over a square
    // if it is then toggle a class that makes them black
    // to make them black we'll use css to mark that class as black
}

const rowDiv = document.querySelectorAll(".rowContainer");
rowDiv.forEach((div) => {
    div.addEventListener("mouseenter", ()=> {
        div.classList.toggle("hovered");
    })
})

