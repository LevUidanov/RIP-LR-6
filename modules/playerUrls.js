const playersBaseUrl = '/players';

export const playerUrls = {
    list({ title = '', position = '' } = {}) {
        const url = new URL(playersBaseUrl, window.location.origin);
        if (title.trim()) url.searchParams.set('title', title.trim());
        if (position) url.searchParams.set('position', position);
        return url.pathname + url.search;
    },

    byId(id) {
        return `${playersBaseUrl}/${encodeURIComponent(id)}`;
    }
};
