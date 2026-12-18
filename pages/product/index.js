import {ProductComponent} from '../../components/product/index.js';
import {BackButtonComponent} from '../../components/back-button/index.js';
import {MainPage} from '../main/index.js';
import {PlayerFormPage} from '../player-form/index.js';
import {playersApi, requestError} from '../../modules/playersApi.js';
import {playerUrls} from '../../modules/playerUrls.js';

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    async render() {
        this.parent.innerHTML = '<section><p role="status">Загрузка игрока…</p></section>';
        const page = this.parent.firstElementChild;
        const statusElement = page.querySelector('[role="status"]');
        const back = new BackButtonComponent(page);
        back.render(() => new MainPage(this.parent).render());
        page.prepend(page.querySelector('#back-button'));

        try {
            const player = await playersApi.get(playerUrls.byId(this.id));
            if (!page.isConnected) return;
            statusElement.remove();
            new ProductComponent(page).render(player, () => new PlayerFormPage(this.parent, this.id).render());
        } catch (error) {
            if (page.isConnected) statusElement.textContent = requestError(error);
        }
    }
}
