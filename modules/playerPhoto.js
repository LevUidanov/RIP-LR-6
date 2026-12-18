export function setPlayerPhoto(image, player) {
    const path = player.src || 'spartak.png';
    if (/^images\/[\w.-]+$/i.test(path) || /^https?:\/\//i.test(path)) {
        image.src = path;
    } else {
        image.src = 'spartak.png';
    }
    image.alt = player.title;
    image.addEventListener('error', () => { image.src = 'spartak.png'; }, { once: true });
}
