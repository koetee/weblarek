import type { IHeaderView } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class Header extends Component<IHeaderView> {
    private readonly counterElement: HTMLElement;
    private readonly basketButton: HTMLButtonElement;

    constructor(container: HTMLElement, onOpenBasket: () => void) {
        super(container);
        this.counterElement = ensureElement('.header__basket-counter', container);
        this.basketButton = ensureElement<HTMLButtonElement>('.header__basket', container);
        this.basketButton.addEventListener('click', onOpenBasket);
    }

    set count(value: IHeaderView['count']) {
        this.counterElement.textContent = String(value);
    }
}
