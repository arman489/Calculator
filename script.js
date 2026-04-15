// Get the display element from HTML
let display = document.getElementById('current');

// Add a number or operator to the screen
function append(value) {
    if (display.innerText === '0' || display.innerText === 'Error') {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

// Clear the screen completely
function clearDisplay() {
    display.innerText = '0';
}

// Delete the last character typed
function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
    // If we deleted everything, show 0 instead of a blank screen
    if (display.innerText === '') {
        display.innerText = '0';
    }
}

// Calculate the percentage
function calculatePercent() {
    try {
        display.innerText = eval(display.innerText) / 100;
    } catch (error) {
        display.innerText = 'Error';
    }
}

// Calculate the final math result in the simplest way using eval()
function calculateResult() {
    try {
        // eval() takes whatever text is on the screen (like "5+5*2")
        // and calculates it instantly. We then put that answer back on the screen.
        display.innerText = eval(display.innerText);
    } catch (error) {
        // Catch any math errors (like "5++2")
        display.innerText = 'Error';
    }
}
