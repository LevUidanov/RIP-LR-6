async function request(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.error || `Ошибка API (HTTP ${response.status}).`);
    }
    return data;
}

function requestWithPlayer(url, method, player) {
    return request(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(player)
    });
}

export const playersApi = {
    get: request,
    create: (url, player) => requestWithPlayer(url, 'POST', player),
    update: (url, player) => requestWithPlayer(url, 'PATCH', player)
};

export function requestError(error) {
    return error instanceof TypeError
        ? 'Не удалось связаться с API. Проверьте запуск сервера ЛР-4.'
        : error.message;
}
