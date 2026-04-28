let prestamos = []
let indiceEdicion = null

const nombreAlumno = document.getElementById("nombreAlumno")
const material = document.getElementById("material")
const botonGuardar = document.getElementById("botonGuardar")
const cuerpoTabla = document.getElementById("cuerpoTabla")
const devuelto = document.getElementById("devuelto")
const mensajeVacio = document.getElementById("mensajeVacio")

botonGuardar.addEventListener("click", guardarPrestamo)

function guardarPrestamo() {
    const nombre = nombreAlumno.value.trim()
    const mat = material.value
    const turnoSeleccionado = document.querySelector("input[name='turno']:checked")
    const estaDevuelto = devuelto.checked

    if (!nombre || !mat || !turnoSeleccionado) {
        alert("Todos los campos son obligatorios")
        return
    }

    const prestamo = {
        nombre,
        material: mat,
        turno: turnoSeleccionado.value,
        devuelto: estaDevuelto
    }

    if (indiceEdicion === null) {
        prestamos.push(prestamo)
    } else {
        prestamos[indiceEdicion] = prestamo
        indiceEdicion = null

        botonGuardar.textContent = "Añadir préstamo"
        botonGuardar.classList.remove("btn-warning")
        botonGuardar.classList.add("btn-info")
    }

    limpiarFormulario()
    pintarPrestamos()
}

function pintarPrestamos() {
    cuerpoTabla.innerHTML = ""

    if (prestamos.length === 0) {
        mensajeVacio.textContent = "No hay préstamos registrados"
        return
    } else {
        mensajeVacio.textContent = ""
    }

    prestamos.forEach((p, i) => {
        cuerpoTabla.innerHTML += `
        <tr>
            <td>${p.nombre}</td>
            <td>${p.material}</td>
            <td>${p.turno}</td>
            <td>${p.devuelto ? "Sí" : "No"}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editar(${i})">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="borrar(${i})">Borrar</button>
            </td>
        </tr>
        `
    })
}

function borrar(indice) {
    prestamos.splice(indice, 1)
    pintarPrestamos()
}

function editar(indice) {
    const p = prestamos[indice]

    nombreAlumno.value = p.nombre
    material.value = p.material
    devuelto.checked = p.devuelto

    const radio = document.querySelector(`input[name="turno"][value="${p.turno}"]`)
    if (radio) radio.checked = true

    indiceEdicion = indice

    botonGuardar.textContent = "Guardar cambios"
    botonGuardar.classList.remove("btn-info")
    botonGuardar.classList.add("btn-warning")
}

function limpiarFormulario() {
    nombreAlumno.value = ""
    material.value = ""
    devuelto.checked = false

    document.querySelectorAll("input[name='turno']").forEach(r => r.checked = false)
}