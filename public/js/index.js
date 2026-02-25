import { getMaquinas } from './services/serviceMaquinas.js';

const grid = document.querySelector('.attractions-grid');

document.addEventListener('DOMContentLoaded', async () => {
    const maquinas = await getMaquinas();
    renderGrid(maquinas);
});

function renderGrid(maquinas) {
    grid.innerHTML = '';

    if (!maquinas || maquinas.length === 0) {
        grid.innerHTML = '<p>No hay atracciones registradas aún.</p>';
        return;
    }

    maquinas.forEach(maq => {
        const card = document.createElement('div');
        card.className = 'attraction-card';

        // Determinar estado amigable
        const statusText = maq.estado === 'activa' ? 'Abierta' :
            maq.estado === 'mantenimiento' ? 'Mantenimiento' : 'Cerrada';
        const statusClass = maq.estado === 'activa' ? 'open' : 'closed';

        card.innerHTML = `
            <div class="attraction-image" style="background-image: url('${maq.foto || 'https://images.unsplash.com/photo-1513889959040-ccbd4171329b?auto=format&fit=crop&q=80&w=800'}');">
                <span class="status ${statusClass}">${statusText}</span>
            </div>
            <div class="attraction-info">
                <h3>${maq.nombreMaquina || 'Sin nombre'}</h3>
                <p class="category">Categoría: ${maq.categoria || 'General'}</p>
                <p class="id-tag">ID: ${maq.id_personalizado || 'MQ-XXX'}</p>
                
                <div class="more-info" id="desc-${maq.id}">
                    <p><strong>Altura mínima:</strong> ${maq.alturaMinima || 'N/A'} cm</p>
                    <p><strong>Tiempo de espera:</strong> ${maq.tiempoEspera || '0'} min</p>
                </div>
                <button class="btn info-btn" onclick="toggleInfo('desc-${maq.id}')">Ver detalles</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.toggleInfo = (id) => {
    const desc = document.getElementById(id);
    const btn = desc.nextElementSibling;
    if (desc.style.display === "block") {
        desc.style.display = "none";
        btn.textContent = "Ver detalles";
    } else {
        desc.style.display = "block";
        btn.textContent = "Cerrar";
    }
};
