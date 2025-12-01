const gridContainer = document.querySelector(".container")

function newCanvas(rows) {
    while(gridContainer.firstChild){
        gridContainer.removeChild(gridContainer.lastChild)
    }

    for(let i = 0; i < rows; ++i){
        let row = document.createElement("div")
        row.className = "gridBox"
        row.style.width = "494px"
        row.style.height = ((494 / rows) + "px")
        gridContainer.appendChild(row)
    }
}

function draw() {
    let gridBoxArray = document.querySelectorAll(".gridBox")

    gridBoxArray.forEach((elem) => {
        elem.addEventListener("mouseover", () =>{
            elem.style.backgroundColor = "red"
        })
    })
}

const canvasBtn = document.querySelector("button")

canvasBtn.addEventListener("click", (e) => {
    let rowsInput = prompt("Enter number of squares: ")

    newCanvas(rowsInput)
    draw()
})


