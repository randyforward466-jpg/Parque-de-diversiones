import { postMaquinas, getMaquinas, deleteMaquinas, putMaquinas } from "../services/serviceMaquinas.js";

const equipo = document.getElementById("equipo");
const categoria = document.getElementById("categoria");
const estado = document.getElementById("estado");
const alturaMinima = document.getElementById("alturaMinima");
const tiempoEspera = document.getElementById("tiempoEspera");
const foto = document.getElementById("foto");
const btnAgregar = document.getElementById("btnAgregar");
const contenedor = document.getElementById("contenedor");

btnAgregar.addEventListener("click", async function () {
    const autoId = `MQ-${Math.floor(100 + Math.random() * 900)}`;
    const valorMaquina = {
        id_personalizado: autoId,
        nombreMaquina: equipo.value,
        categoria: categoria.value,
        estado: estado.value,
        alturaMinima: alturaMinima.value,
        tiempoEspera: tiempoEspera.value,
        foto: foto.value
    }

    const maquinaGuardada = await postMaquinas(valorMaquina)
    console.log(maquinaGuardada);

    limpiarFormulario();
    mostrarMaquinas()
})

function limpiarFormulario() {
    equipo.value = "";
    alturaMinima.value = "";
    tiempoEspera.value = "";
    foto.value = "";
}

mostrarMaquinas()

async function mostrarMaquinas() {
    const maquinasObtenidas = await getMaquinas();
    contenedor.innerHTML = "";

    if (!maquinasObtenidas) return;

    for (let index = 0; index < maquinasObtenidas.length; index++) {
        const maquina = maquinasObtenidas[index];
        const divIndividual = document.createElement("div");

        divIndividual.style.border = "1px solid #ddd";
        divIndividual.style.margin = "10px 0";
        divIndividual.style.padding = "15px";
        divIndividual.style.borderRadius = "8px";
        divIndividual.style.backgroundColor = "#fff";
        divIndividual.style.textAlign = "left";

        divIndividual.innerHTML = `
            <h2>${maquina.nombreMaquina || maquina.name || "Sin nombre"}</h2>
            <p><strong>ID:</strong> ${maquina.id_personalizado || 'N/A'}</p>
            <p><strong>Categoría:</strong> ${maquina.categoria || 'N/A'}</p>
            <p><strong>Estado:</strong> ${maquina.estado || 'N/A'}</p>
            <p><strong>Altura mín:</strong> ${maquina.alturaMinima || '0'} cm</p>
            <p><strong>Espera:</strong> ${maquina.tiempoEspera || '0'} min</p>
        `;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn btn-danger";
        btnEliminar.style.marginRight = "10px";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn btn-edit";

        divIndividual.appendChild(btnEliminar);
        divIndividual.appendChild(btnEditar);
        contenedor.appendChild(divIndividual);

        btnEliminar.addEventListener("click", function () {
            eliminarMaquinas(maquina.id);
        })

        btnEditar.addEventListener("click", function () {
            // Eliminar contenido previo de edición si existe
            const editSection = document.createElement("div");
            editSection.style.marginTop = "15px";
            editSection.style.padding = "10px";
            editSection.style.borderTop = "1px solid #eee";

            editSection.innerHTML = `
                <input type="text" id="edit-nombre-${maquina.id}" value="${maquina.nombreMaquina || ''}" placeholder="Nombre">
                <input type="number" id="edit-altura-${maquina.id}" value="${maquina.alturaMinima || ''}" placeholder="Altura">
                <button id="btn-save-${maquina.id}" class="btn">Actualizar</button>
            `;

            divIndividual.appendChild(editSection);

            document.getElementById(`btn-save-${maquina.id}`).addEventListener("click", function () {
                const updatedData = {
                    ...maquina,
                    nombreMaquina: document.getElementById(`edit-nombre-${maquina.id}`).value,
                    alturaMinima: document.getElementById(`edit-altura-${maquina.id}`).value
                };
                actualizarMaquinas(updatedData, maquina.id);
            })
        })
    }
}

async function eliminarMaquinas(id) {
    if (confirm('¿Eliminar esta máquina?')) {
        await deleteMaquinas(id);
        mostrarMaquinas()
    }
}

async function actualizarMaquinas(data, id) {
    const maquinaActualizada = await putMaquinas(data, id)
    console.log(maquinaActualizada);
    mostrarMaquinas();
}
