import type { TBasketCardData } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Card } from './Card';

export class BasketCard extends Card<TBasketCardData> {
    private readonly indexElement: HTMLElement;
    private readonly buttonElement: HTMLButtonElement;

    constructor(container: HTMLElement, onRemove: () => void) {
        super(container);
        this.indexElement = ensureElement('.basket__item-index', container);
        this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', container);
        this.buttonElement.addEventListener('click', onRemove);
    }

    set index(value: TBasketCardData['index']) {
        this.indexElement.textContent = String(value);
    }

    set buttonDisabled(value: TBasketCardData['buttonDisabled']) {
        this.buttonElement.disabled = value;
    }
}
