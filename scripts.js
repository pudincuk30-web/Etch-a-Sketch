console.log("hello world!");
// how will i make the damn grids??
// make a big container that will contain everything
// add 16 divs into that big container
// add 16 divs inside each div
const bigContainer = document.querySelector(".container")

// lets use  loop to make this fast
// make 16 divs that will make the columns
// set a variable i as the counter , default value at 0
// as long as it's below 16, create a div and set their class to "columnContainer"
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