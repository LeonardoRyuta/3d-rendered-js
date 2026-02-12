const canvas = document.getElementById('canvas');
canvas.width = 800;
canvas.height = 800;
const ctx = canvas.getContext('2d');
const w = canvas.width;
const h = canvas.height;
let tz = 0;
let tx = 0;
let ty = 0;
let zoom = 5;

function clear() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'black';
    ctx.strokeRect(0, 0, w, h);
}

function point({ x, y }) {
    const s = 10

    ctx.fillRect(x - s / 2, y - s / 2, s, s);
}

function screen(p) {
    //-1..1 -> 0..2 -> 0..1 -> 0..w
    const x = ((p.x + 1) / 2) * w;
    const y = (1 - (p.y + 1) / 2) * h;

    return { x, y }
}

function project3D(p) {
    const z = p.z
    x = p.x / z;
    y = p.y / z;

    return { x, y }
}

function line(p1, p2) {
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.closePath();
    ctx.stroke();
}

function translateZ({ x, y, z }, dz) {
    return { x, y, z: z + dz }
}

function trigratios(theta) {
    return {
        sin: Math.sin(theta),
        cos: Math.cos(theta)
    }
}

function rotateY({ x, y, z }, theta) {
    const { sin, cos } = trigratios(theta);
    return {
        x: x * cos - z * sin,
        y,
        z: x * sin + z * cos
    }
}

function rotateX({ x, y, z }, theta) {
    const { sin, cos } = trigratios(theta);
    return {
        x,
        y: y * cos - z * sin,
        z: y * sin + z * cos
    }
}

function rotateZ({ x, y, z }, theta) {
    const { sin, cos } = trigratios(theta);
    return {
        x: x * cos - y * sin,
        y: x * sin + y * cos,
        z
    }
}

function getCoord(p) {
    return screen(project3D(translateZ(rotateX(rotateY(p, ty), tx), zoom)));
}

function frame() {
    clear();

    edges.forEach((edge) => {
        const p1 = getCoord(edge[0]);
        const p2 = getCoord(edge[1]);
        line(p1, p2);
    })

}