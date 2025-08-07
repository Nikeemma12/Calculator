const input = document.getElementById("input")
let light = false
const display = (a) => {
    input.value+=a
}
const remove = () => {
    newValue = input.value.slice(0,-1)
    input.value=newValue
}
const clearScreen = () => {
    input.value = ""
}
const run = () => {
    try {
        let result = eval(input.value)
        result = String(result)
        let newResult = result.slice(result.indexOf(".") + 1)
        if(newResult.length > 5){
            result = Number(result).toFixed(2)
        }
        input.value = Number(result)
    } 
    catch (error){
        if(typeof input.value !== number)
        alert("Pls enter a number")
    }
    
}
const toggle = () => {
    const container = document.querySelector(".container")
    const button = document.querySelectorAll("button")
    const togglebtn = document.getElementById("toggle")
    const operators = document.querySelectorAll("#operator")
    const equal = document.getElementById("equal")
    const number = document.querySelectorAll("#number")
    if(!light) {
        document.body.style.backgroundColor = "white"
        button.forEach(all => {
            all.style.backgroundColor = "hsla(0, 15.30%, 88.40%, 0.50)"
            all.style.color =  "hsla(240, 6%, 23%, 0.432)"
        });
        container.style.backgroundColor = "white"
        input.style.backgroundColor = "hsl(230, 17%, 93%)"
        input.style.color = "rgb(4, 1, 35)"
        togglebtn.style.backgroundImage = "linear-gradient(to right, hsl(230, 17%, 93%), rgb(4, 1, 20))"
        light = true
    } else {
        document.body.style.backgroundColor = "black"
        number.forEach(all => {
            all.style.backgroundColor = "hsla(240, 6%, 23%, 0.432)"
            all.style.color =  "white"
        });
        container.style.backgroundColor = "rgb(4, 1, 20)"
        input.style.backgroundColor = "rgb(4, 1, 35)"
        input.style.color = "white"
        togglebtn.style.backgroundImage = "linear-gradient(to right, hsla(240, 6%, 23%, 0.432), white)"
        operators.forEach(all => {
            all.style.backgroundColor = "hsla(240, 6%, 23%, 0.432)"
            all.style.color =  "rgba(50, 62, 226, 0.658)"
        });
        equal.style.backgroundColor = "white"
        equal.style.color="rgba(50, 62, 226, 0.658)"
        light = false
    }
}