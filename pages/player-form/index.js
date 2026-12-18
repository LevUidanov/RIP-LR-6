import {MainPage} from '../main/index.js';
import {ProductPage} from '../product/index.js';
import {playersApi, requestError} from '../../modules/playersApi.js';
import {playerUrls} from '../../modules/playerUrls.js';

export class PlayerFormPage {
    constructor(parent, id = null) {
        this.parent = parent;
        this.id = id;
    }

    async render() {
        const editing = this.id !== null;
        this.parent.innerHTML = `
            <section class="player-form-page">
                <button id="form-back" type="button" class="btn btn-outline-light mb-3">Назад</button>
                <h1>${editing ? 'Редактирование игрока' : 'Добавление игрока'}</h1>
                <p role="status"></p>
                <form>
                    <fieldset>
                        <label class="form-label" for="form-name">Имя игрока</label>
                        <input class="form-control mb-3" id="form-name" name="title" required autocomplete="off">
                        <label class="form-label" for="form-position">Позиция</label>
                        <input class="form-control mb-3" id="form-position" name="position" required autocomplete="off">
                        <label class="form-label" for="form-photo">Путь к фотографии</label>
                        <input class="form-control mb-3" id="form-photo" name="src" required autocomplete="off">
                        <label class="form-label" for="form-description">Описание</label>
                        <textarea class="form-control" id="form-description" name="text" rows="4" required></textarea>
                        <button class="btn btn-primary mt-3" type="submit">Сохранить</button>
                    </fieldset>
                </form>
            </section>
        `;
        const page = this.parent.firstElementChild;
        const form = page.querySelector('form');
        const back = page.querySelector('#form-back');
        const fields = form.querySelector('fieldset');
        const message = page.querySelector('[role="status"]');
        back.onclick = () => {
            if (editing) new ProductPage(this.parent, this.id).render();
            else new MainPage(this.parent).render();
        };

        form.onsubmit = async (event) => {
            event.preventDefault();
            const player = Object.fromEntries(new FormData(form));
            for (const field of Object.keys(player)) player[field] = player[field].trim();
            if (Object.values(player).some((value) => !value)) {
                message.textContent = 'Заполните все поля.';
                return;
            }

            fields.disabled = true;
            back.disabled = true;
            message.textContent = 'Сохранение…';
            try {
                const saved = editing
                    ? await playersApi.update(playerUrls.byId(this.id), player)
                    : await playersApi.create(playerUrls.list(), player);
                if (page.isConnected) new ProductPage(this.parent, saved.id).render();
            } catch (error) {
                if (page.isConnected) {
                    message.textContent = requestError(error);
                    fields.disabled = false;
                    back.disabled = false;
                }
            }
        };
        if (!editing) return;

        fields.disabled = true;
        message.textContent = 'Загрузка данных для редактирования…';
        try {
            const player = await playersApi.get(playerUrls.byId(this.id));
            if (!form.isConnected) return;
            ['title', 'position', 'src', 'text'].forEach((field) => {
                form.elements.namedItem(field).value = player[field] ?? '';
            });
            fields.disabled = false;
            message.textContent = '';
        } catch (error) {
            if (page.isConnected) message.textContent = requestError(error);
        }
    }
}
