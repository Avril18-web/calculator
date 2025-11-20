function press(value) {
    const screen = document.getElementById("screen");
    screen.value += value;
    scrollToEnd(screen);
}

function clearInput() {
    const screen = document.getElementById("screen");
    screen.value = "";
}

function deleteInput() {
    const screen = document.getElementById("screen");
    screen.value = screen.value.slice(0, -1);
    scrollToEnd(screen);
}

function equals() {
    const screen = document.getElementById("screen");
    let num = screen.value;

    num = num.replace(/π/g, "Math.PI");
    num = num.replace(/√/g, "Math.sqrt");
    num = num.replace(/sin/g, "Math.sin");
    num = num.replace(/cos/g, "Math.cos");
    num = num.replace(/tan/g, "Math.tan");
    num = num.replace(/log/g, "Math.log10");
    num = num.replace(/ln/g, "Math.log");
    num = num.replace(/\^/g, "**");

    try {
        screen.value = eval(num);
        scrollToEnd(screen);
    } catch(e) {
        screen.value = "Error";
        scrollToEnd(screen);
    }
}

function scrollToEnd(element) {
    element.scrollLeft = element.scrollWidth;
}