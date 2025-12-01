const gridContainer = document.querySelector(".container")

function newCanvas(rows) {
    while(gridContainer.firstChild){
        gridContainer.removeChild(gridContainer.lastChild)
    }

    //row creation
    for(let i = 0; i < rows; ++i){
        let row = document.createElement("div")
        row.className = "gridRow"
        row.style.width = "494px"
        row.style.height = ((494 / rows) + "px")
        gridContainer.appendChild(row)
    }

    let rowArray = document.querySelectorAll(".gridRow")

    rowArray.forEach((elem) => {
        for (let i = 0; i < rows; ++i){
            let box = document.createElement("div")
            box.className = "gridBox"
            box.style.width = ((494 / rows) + "px")
            box.style.height = ((494 / rows) + "px")
            elem.appendChild(box)
        }       
    })
}

function draw() {
    let gridBoxArray = document.querySelectorAll(".gridBox")

    gridBoxArray.forEach((elem) => {
            elem.addEventListener("mouseover", () =>{
                let elemStyle = window.getComputedStyle(elem)
                let boxColour = elemStyle.getPropertyValue("background-color")

                if (boxColour === "rgb(255, 255, 255)"){
                    elem.style.backgroundColor = "rgb(" + getRandomRGBString() + ")"
                } else {
                    elem.addEventListener("mouseover", () =>{
                    let boxOpacity = elemStyle.getPropertyValue("opacity")
                    let boxOpacityInt = Number(boxOpacity)
                    
                    elem.style.opacity = (boxOpacityInt += 0.1)
                    
                    boxOpacityInt = 0.1
                    boxOpacity = 0.1
                })
            }
        })
    })
}


function getRandomRGBString(){
    let r = Math.floor(Math.random() * 255)
    let g = Math.floor(Math.random() * 255)
    let b = Math.floor(Math.random() * 255)

    return r + "," + g + "," + b
}

console.log(getRandomRGBString())

const canvasBtn = document.querySelector("button")

canvasBtn.addEventListener("click", (e) => {
    let rowsInput = prompt("Enter number of squares: ")

    if(rowsInput > 100){
        alert("Number cannot be greater than 100")
    } else if (rowsInput < 0){
        alert("Number cannot be less than 0")
    } else {
        newCanvas(rowsInput)
        draw()
    }
})


