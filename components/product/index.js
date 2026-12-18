import {setPlayerPhoto} from '../../modules/playerPhoto.js';

export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    render(player, editPlayer) {
        const card = document.createElement('article');
        card.className = 'card player-details';
        card.innerHTML = `
            <div class="row g-0">
                <div class="col-md-4"><img class="card-img-side" alt=""></div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h1 class="h4"></h1>
                        <p class="position"></p>
                        <p class="description"></p>
                        <button type="button" class="btn btn-primary">Редактировать</button>
                    </div>
                </div>
            </div>
        `;
        setPlayerPhoto(card.querySelector('img'), player);
        card.querySelector('h1').textContent = player.title;
        card.querySelector('.position').textContent = player.position;
        card.querySelector('.description').textContent = player.text;
        card.querySelector('button').onclick = editPlayer;
        this.parent.append(card);
    }
}
