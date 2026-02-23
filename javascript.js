const container = document.querySelector('.container')

generateDivGrid(5, 5)
function generateDivGrid (height, length){
    for (let i = 0; i < height; i++){
        const line = document.createElement('div')
        line.classList = 'line-container'
        for (let j = 0; j < length; j++){
            const div = document.createElement('div')
            div.classList = "square"
            line.appendChild(div); 
        }
        container.appendChild(line)
    }
}