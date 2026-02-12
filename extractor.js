async function handleFileSelect() {
    if (fileInput.files.length === 0) {
        console.warn("No file selected.");
        return;
    }

    const file = fileInput.files[0];
    console.log("Selected file: ", file);
    loadObjFile(URL.createObjectURL(file)).then(data => {
        edges = parseEdges(data);
        console.log("Loaded edges: ", edges);
        frame();
    }).catch(error => {
        console.error("Error loading OBJ file: ", error);
    });
}

async function loadObjFile(url) {
    console.log(`Loading OBJ file from: ${url}`);
    return fetch(url)
        .then(response => response.text())
        .then(text => {
            const vertices = [];
            const faces = [];
            const lines = text.split('\n');
            for (const line of lines) {
                const parts = line.trim().split(/\s+/);
                if (parts[0] === 'v') {
                    vertices.push({
                        x: parseFloat(parts[1]),
                        y: parseFloat(parts[2]),
                        z: parseFloat(parts[3])
                    });
                } else if (parts[0] === 'f') {
                    faces.push(parts.slice(1).map(part => {
                        const vertexIndex = part.split('/')[0];
                        return parseInt(vertexIndex) - 1; // OBJ indices are 1-based
                    }));
                }
            }
            return { vertices, faces };
        });
}

function parseEdges({ vertices, faces }) {
    const edges = [];
    for (const face of faces) {
        for (let i = 0; i < face.length; i++) {
            const v1 = vertices[face[i]];
            const v2 = vertices[face[(i + 1) % face.length]];
            edges.push([v1, v2]);
        }
    }
    return edges;
}