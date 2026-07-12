// LÓGICA DE LOS 4 DIVS ORIGINALES
const cambiarANegro = (event) => {
    event.target.style.backgroundColor = 'black';
};

document.getElementById('div-azul').addEventListener('click', cambiarANegro);
document.getElementById('div-rojo').addEventListener('click', cambiarANegro);
document.getElementById('div-verde').addEventListener('click', cambiarANegro);
document.getElementById('div-amarillo').addEventListener('click', cambiarANegro);

// LÓGICA DE TECLADO
let colorGlobal = ''; 

const crearNuevoDiv = (color) => {
    const nuevoDiv = document.createElement('div');
    nuevoDiv.className = 'box nuevo-div-animado';
    nuevoDiv.style.width = '200px';
    nuevoDiv.style.height = '200px';
    nuevoDiv.style.backgroundColor = color;
    nuevoDiv.style.border = '2px solid black';
    
    document.getElementById('nuevo-contenedor').appendChild(nuevoDiv);
};

document.addEventListener('keydown', function (event) {
    const divKey = document.getElementById('key');
    const tecla = event.key.toLowerCase();

    if (tecla === 'a') {
        colorGlobal = 'pink';
        divKey.style.backgroundColor = colorGlobal;
    } else if (tecla === 's') {
        colorGlobal = 'orange';
        divKey.style.backgroundColor = colorGlobal;
    } else if (tecla === 'd') {
        colorGlobal = 'skyblue';
        divKey.style.backgroundColor = colorGlobal;
    } 
    else if (tecla === 'q') {
        crearNuevoDiv('purple');
    } else if (tecla === 'w') {
        crearNuevoDiv('gray');
    } else if (tecla === 'e') {
        crearNuevoDiv('brown');
    }
});