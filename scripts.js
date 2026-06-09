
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