const API_URL = 'http://localhost:3001/attractions';

export const getEquipos = async () => {
    const response = await fetch(API_URL);
    return await response.json();
};

export const postEquipos = async (data) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return await response.json();
};

export const deleteEquipos = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    return await response.json();
};

export const putEquipos = async (data, id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return await response.json();
};
