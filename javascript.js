const container = document.querySelector('.container')
const button = document.querySelector('.new-grid')

const maxScreenWidth = 960;
const maxScreenHeight = 960; 

const maxNumSquares = 20; 

button.addEventListener('click', ()=>{
    console.log("button pressed")
    getGridSize()
})

function getGridSize(extraMessage){
    removeDivGrid(); 

    let sign = prompt(`${extraMessage} What's your grid size? (number of squares per size)`)

    if (sign == null){
        getGridSize("No size extered."); 
    }
    else if (isNaN(parseInt(sign))){
        getGridSize("Enter a number.");
    }
    else if (parseInt(sign) > maxNumSquares){
        getGridSize(`Enter a smaller number (max ${maxNumSquares}).`)
    }
    else if (parseInt(sign) < 0){
        getGridSize("Enter a positive number")
    }
    else { generateDivGrid(parseInt(sign), parseInt(sign))}
}

function generateDivGrid (numDivs){
    let divSize; 
    maxScreenHeight  > maxScreenWidth   ? divSize = maxScreenWidth/numDivs : divSize = maxScreenHeight/numDivs

    for (let i = 0; i < numDivs; i++){
        const line = document.createElement('div')
        line.classList = 'line-container'
        for (let j = 0; j < numDivs; j++){
            const div = document.createElement('div')
            div.classList = "square"

            div.addEventListener('mouseover', (e) => {
                console.log('hover')
                whenHover(e); 
            })
            div.style.backgroundColor = "rgb(0 0 0)";
            div.style.height = `${divSize}px`
            div.style.width = `${divSize}px`

            line.appendChild(div); 
        }
        container.appendChild(line)
    }
}

function removeDivGrid(){
    const divs = document.querySelectorAll(".square");
    const lines = document.querySelectorAll(".lines");

    divs.forEach((div) => {
        div.remove(); 
    })
    lines.forEach((line)=>{
        line.remove();
    })
}

function whenHover(event){
    const hueValue = event.target.style.backgroundColor.replace(/ /g, '').slice(4, -1).split(',').map(e => parseInt(e));
    
    let rgbIndex
    while(true){
        let num = Math.random(); 
        num < 1/3 ? rgbIndex = 0 : 
        num < 2/3 ? rgbIndex = 1 : rgbIndex = 2;

        if (hueValue[rgbIndex] < 255) {hueValue[rgbIndex] += 50; break} else continue;

    }
    event.target.style.backgroundColor = `rgb(${hueValue.join()}) `
}