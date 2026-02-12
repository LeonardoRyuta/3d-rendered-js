const screenW = window.innerWidth;
const screenH = window.innerHeight;
const ratio = screenW / screenH;
let dragging = false;

canvas.addEventListener('mousedown', (e) => {
    dragging = true;
    canvas.addEventListener('mousemove', onMouseMove);
    frame();
})

canvas.addEventListener('mouseup', (e) => {
    dragging = false;
    canvas.removeEventListener('mousemove', onMouseMove);
    frame();
})

canvas.addEventListener('mouseleave', (e) => {
    dragging = false;
    canvas.removeEventListener('mousemove', onMouseMove);
    frame();
})

function onMouseMove(e) {
    console.log(`Mouse moved: ${e.movementX}, ${e.movementY}`);
    tx -= e.movementY * 0.01;
    ty += e.movementX * 0.01;
    frame();
}

canvas.addEventListener('wheel', (e) => {
    if (zoom >= 2) {
        zoom += e.deltaY / 100;
    } else {
        zoom = 2;
    }
    frame();
})

const fileInput = document.getElementById('fileInput');

fileInput.addEventListener('change', handleFileSelect, false);