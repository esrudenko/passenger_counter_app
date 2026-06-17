let couter = document.getElementById("counter")
let savedCounter = document.getElementById("saved_counter")

let incrementBtn = document.getElementById("increment-btn")
let saveBtn = document.getElementById("save-btn")

let count = 0

function incrementCounter() {
    count += 1
    couter.textContent = count
}

function save() {
    savedCounter.textContent += count + " - "
    count =0
    couter.textContent = 0
}