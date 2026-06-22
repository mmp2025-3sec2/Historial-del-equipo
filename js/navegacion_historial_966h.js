// ======================================
// VARIABLES
// ======================================

const contenido = document.getElementById("contenido");

let anioActual = "";
let fechaActual = "";
let sistemaActual = "";

// ======================================
// MOSTRAR FECHAS
// ======================================

function mostrarFechas(anio) {
    anioActual = anio;

    const fechas = [...new Set(
        historial
        .filter(item => item.anio === anio)
        .map(item => item.fecha)
    )];

    let html = `
    
    <div class="ruta">
        Inicio > ${anio}
    </div>

    <div class="card">
        <h2>Año ${anio}</h2>
        <p>Seleccione una fecha.</p>
    </div>
    
    `;

    fechas.forEach(fecha => {

        html += `
        
        <button class="opcion"
            onclick="mostrarSistemas('${anio}','${fecha}')">
            ${fecha}
        </button>

        `;

    });

    contenido.innerHTML = html;
}

// ======================================
// MOSTRAR SISTEMAS
// ======================================

function mostrarSistemas(anio, fecha){

    anioActual = anio;
fechaActual = fecha;

    const sistemas = [...new Set(
        historial
        .filter(item =>
            item.anio === anio &&
            item.fecha === fecha)
        .map(item => item.sistema)
    )];

    let html = `
    
    <button class="btn-nav"
onclick="mostrarFechas('${anio}')">

← Volver a Fechas

</button>

    <div class="ruta">
        Inicio > ${anio} > ${fecha}
    </div>

    <div class="card">
        <h2>Fecha: ${fecha}</h2>
        <p>Seleccione un sistema.</p>
    </div>
    
    `;

    sistemas.forEach(sistema => {

        html += `
        
        <button class="opcion"
            onclick="mostrarActividades('${anio}','${fecha}','${sistema}')">

            ${sistema}

        </button>
        
        `;

    });

    contenido.innerHTML = html;
}

// ======================================
// MOSTRAR ACTIVIDADES
// ======================================

function mostrarActividades(anio, fecha, sistema){

anioActual = anio;
fechaActual = fecha;
sistemaActual = sistema;

    const actividades = historial.filter(item =>

        item.anio === anio &&
        item.fecha === fecha &&
        item.sistema === sistema

    );

    let html = `
    
    <button class="btn-nav"
onclick="mostrarSistemas('${anio}','${fecha}')">

← Volver a Sistemas

</button>

    <div class="ruta">
        Inicio > ${anio} > ${fecha} > ${sistema}
    </div>

    <div class="card">
        <h2>${sistema}</h2>
        <p>Seleccione una actividad.</p>
    </div>
    
    `;

    actividades.forEach((actividad, index) => {

        html += `
        
        <button class="opcion"
        onclick="mostrarDetalle(${historial.indexOf(actividad)})">

        ${actividad.actividad}

        </button>
        
        `;

    });

    contenido.innerHTML = html;
}

// ======================================
// MOSTRAR DETALLE
// ======================================

function mostrarDetalle(id){

    const actividad = historial[id];

    let html = `
    
    <button class="btn-nav"
    onclick="mostrarActividades(
    '${actividad.anio}',
    '${actividad.fecha}',
    '${actividad.sistema}'
    )">
    ← Volver a Actividades
    </button>

    <button class="btn-nav"
    onclick="inicio()">
    🏠 Inicio
    </button>

    <br><br>

    <div class="ruta">
        Inicio > ${actividad.anio}
        > ${actividad.fecha}
        > ${actividad.sistema}
        > ${actividad.actividad}
    </div>

    <div class="card">

        <h2>${actividad.actividad}</h2>

        <p>
            <strong>Fecha:</strong>
            ${actividad.fecha}

            <br><br>

            <strong>Sistema:</strong>
            ${actividad.sistema}

            <br><br>

            <strong>Descripción:</strong>

            <br><br>

            ${actividad.descripcion}
        </p>

    </div>

    ${actividad.foto ? `
    <div class="card">
        <h2>Evidencia fotográfica</h2>

        <img 
            src="${actividad.foto}" 
            alt="${actividad.actividad}" 
            class="foto-evidencia"
        >
    </div>
    ` : ""}

    `;

    contenido.innerHTML = html;
}
function inicio(){

contenido.innerHTML = `

<div class="card">

<h2>
Bienvenido al Historial de Actividades
</h2>

<p>

Seleccione un año del menú lateral para consultar
las actividades realizadas al Cargador Frontal
Caterpillar 966H del Instituto CETEMIN.

</p>

</div>

`;

}
function mostrarFotos(event){
    const galeria = document.getElementById("galeriaFotos");
    galeria.innerHTML = "";

    const archivos = event.target.files;

    for(let i = 0; i < archivos.length; i++){
        const imagen = document.createElement("img");
        imagen.src = URL.createObjectURL(archivos[i]);
        imagen.classList.add("foto-actividad");

        galeria.appendChild(imagen);
    }
}