//GET MAQUINAS funcion que consulta al endpoint a traves de un fetch


async function getMaquinas() {
    try {
        const respuestaServidor = await fetch("http://localhost:3001/maquinas", {
            method: "GET"
        })
        const datosMaquinas = await respuestaServidor.json();
        return datosMaquinas;
    } catch (error) {
        console.error("Error al obtener las maquinas", error);
    }
}

export { getMaquinas }

//POST MAQUINAS


async function postMaquinas(maquina) {
    try {
        const respuesta = await fetch("http://localhost:3001/maquinas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(maquina)
        })
        const datosMaquinas = await respuesta.json();
        return datosMaquinas;
    } catch (error) {
        console.error("Error al guardar la maquina", error);
    }
}

export { postMaquinas }

//PUT MAQUINAS


async function putMaquinas(maquina, id) {
    try {
        const respuesta = await fetch("http://localhost:3001/maquinas/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(maquina)
        })
        const datosMaquinas = await respuesta.json();
        return datosMaquinas;
    } catch (error) {
        console.error("Error al actualizar la maquina", error);
    }
}

export { putMaquinas }

//DELETE MAQUINAS


async function deleteMaquinas(id) {
    try {
        const respuesta = await fetch("http://localhost:3001/maquinas/" + id, {
            method: "DELETE",
        })
        const datosMaquinas = await respuesta.json();
        return datosMaquinas;
    } catch (error) {
        console.error("Error al eliminar la maquina", error);
    }
}

export { deleteMaquinas }
