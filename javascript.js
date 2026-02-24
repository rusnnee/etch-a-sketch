const container = document.querySelector('.container')
const button = document.querySelector('.new-grid')
const btnDarkLight = document.querySelector('.toggle-dark')
let isDarkMode = false; 

const maxScreenWidth = 960;
const maxScreenHeight = 960; 
const maxNumSquares = 20; 

button.addEventListener('click', ()=>{
    console.log("button pressed")
    getGridSize()
})

btnDarkLight.addEventListener('click', () => changeDarkLightMode())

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
            div.style.height = `${divSize}px`
            div.style.width = `${divSize}px`

            isDarkMode ? div.style.backgroundColor = "rgb(0 0 0)" : div.style.backgroundColor = "rgb(255 255 255)";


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
    const hueValue = getRBBValue(event.target)

    let rgbIndex
    while(true){

        const isMaxColor = hueValue.every((value) =>{
            return isDarkMode? value >= 250 : value <= 5 ; 
        })

        if (isMaxColor) {
            console.log("max colour")
            break; 
        }
        let num = Math.random(); 
        num < 1/3 ? rgbIndex = 0 : 
        num < 2/3 ? rgbIndex = 1 : rgbIndex = 2;

        if (isDarkMode){
            if (hueValue[rgbIndex] <= 205) {hueValue[rgbIndex] += 50; break} else continue;
        }
        else{
            if (hueValue[rgbIndex] >= 50) {hueValue[rgbIndex] -= 50; break} else continue;
        }
    }
    event.target.style.backgroundColor = `rgb(${hueValue.join()}) `
}

function changeDarkLightMode(event){
    console.log("change dark/light mode")

    document.body.classList.toggle("dark-mode");
    isDarkMode = !isDarkMode; 
    changeSquareColours();
}

function changeSquareColours(){
    console.log('change colours')
    divs = document.querySelectorAll('.square');

    divs.forEach((div)=>{
        div.style.backgroundColor = `rgb(${getRBBValue(div).map (e => 255-e).join()}) `
    })
}

function getRBBValue(item){
    return item.style.backgroundColor.replace(/ /g, '').slice(4, -1).split(',').map(e => parseInt(e));
}