const vertices = [
    {x: -0.5, y:0.5, z:0.5},
    {x: 0.5, y:0.5, z:0.5},
    {x: -0.5, y:-0.5, z:0.5},
    {x: 0.5, y:-0.5, z:0.5},

    {x: -0.5, y:0.5, z:-0.5},
    {x: 0.5, y:0.5, z:-0.5},
    {x: -0.5, y:-0.5, z:-0.5},
    {x: 0.5, y:-0.5, z:-0.5},
];

const cubeEdges = [
    [vertices[0], vertices[1]],
    [vertices[0], vertices[2]],
    [vertices[1], vertices[3]],
    [vertices[2], vertices[3]],

    [vertices[4], vertices[5]],
    [vertices[4], vertices[6]],
    [vertices[5], vertices[7]],
    [vertices[6], vertices[7]],

    [vertices[0], vertices[4]],
    [vertices[1], vertices[5]],
    [vertices[2], vertices[6]],
    [vertices[3], vertices[7]],
];