function setColor(element){
    const computedColor = window.getComputedStyle(element).backgroundColor;
    if(computedColor === "rgb(255, 255, 255)"){
        var red = Math.floor(Math.random() * 256);
        var green = Math.floor(Math.random() * 256);
        var blue = Math.floor(Math.random() * 256);

        var newColor = `rgba(${red},${green},${blue})`;
        element.style.opacity = 0.1;
        element.style.backgroundColor = newColor;
    }else{
        element.style.opacity = Math.min(parseFloat(element.style.opacity) + 0.1 , 1);
        console.log(element.style.opacity);
    }
}

function changeColor(event){
    const square = event.target;
    setColor(square);
}

function createGrid(grid_size) {
    const grid_containter = document.querySelector(".container");
    for(let i = 0; i < grid_size; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for(let j = 0; j < grid_size; j++){
            const square = document.createElement("div");
            square.classList.add("square");
            square.addEventListener("mouseenter",changeColor);
            row.appendChild(square);
        }
        grid_containter.appendChild(row);
    }
}

function setGrid(){
    let grid_size = prompt("Enter the number of square per side");
    while(!Number.isInteger(Number(grid_size)) || grid_size === ""){
        grid_size = prompt("Invalid number, please enter integer for the number of square per side!");
    }

    grid_size = grid_size > 100 ? 100 : grid_size;
    const root = document.documentElement;

    if (grid_size < 25)                        root.style.setProperty('--border_size', '3px');
    else if(25 <= grid_size && grid_size < 50) root.style.setProperty('--border_size', '2px');
    else if(50 <= grid_size && grid_size < 75) root.style.setProperty('--border_size', '1px');
    else root.style.setProperty('--border_size', '0.5px');

    createGrid(grid_size);
}

setGrid();

const button = document.querySelector("button");
button.addEventListener("click", () => {
    const grid_containter = document.querySelector(".container");
    while (grid_containter.firstChild) {
        grid_containter.removeChild(grid_containter.firstChild);
    }
    setGrid();
})
