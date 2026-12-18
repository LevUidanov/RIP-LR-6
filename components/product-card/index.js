import {setPlayerPhoto} from '../../modules/playerPhoto.js';

export class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    render(player, openPlayer) {
        const card = document.createElement('article');
        card.className = 'card player-card';
        card.innerHTML = `
            <img class="card-img-top" alt="">
            <div class="card-body">
                <h2 class="card-title h5"></h2>
                <p class="card-text"></p>
                <button type="button" class="btn btn-primary">Подробнее</button>
            </div>
        `;
        setPlayerPhoto(card.querySelector('img'), player);
        card.querySelector('h2').textContent = player.title;
        card.querySelector('p').textContent = player.position;
        card.querySelector('button').onclick = () => openPlayer(player.id);
        this.parent.append(card);
    }
}
