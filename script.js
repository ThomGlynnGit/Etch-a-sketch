const gridContainer = document.querySelector(".container")

for(let i = 0; i < 16; i++){
    let square = document.createElement("div")
    square.className = "gridBox"
    square.style.width = "50px"
    square.style.height = "50px"
    gridContainer.appendChild(square)
}