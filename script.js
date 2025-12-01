const gridContainer = document.querySelector(".container")

function newCanvas(squares) {
    while(gridContainer.firstChild){
        gridContainer.removeChild(gridContainer.lastChild)
    }

    for(let i = 0; i < squares; i++){
        let square = document.createElement("div")
        square.className = "gridBox"
        square.style.width = "50px"
        square.style.height = "50px"
        gridContainer.appendChild(square)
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
    let squaresInput = prompt("Enter number of squares: ")

    newCanvas(squaresInput)
    draw()
})


