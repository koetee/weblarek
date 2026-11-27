import type { TBasketView } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class BasketView extends Component<TBasketView> {
    private readonly listElement: HTMLUListElement;
    private readonly emptyElement: HTMLElement;
    private readonly priceElement: HTMLElement;
    private readonly checkoutButton: HTMLButtonElement;

    constructor(container: HTMLElement, onCheckout: () => void) {
        super(container);
        this.listElement = ensureElement<HTMLUListElement>('.basket__list', container);
        this.emptyElement = ensureElement('.basket__empty', container);
        this.priceElement = ensureElement('.basket__price', container);
        this.checkoutButton = ensureElement<HTMLButtonElement>('.basket__button', container);
        this.checkoutButton.disabled = true;
        this.checkoutButton.addEventListener('click', onCheckout);
    }

    set items(values: TBasketView['items']) {
        const isEmpty = values.length === 0;
        this.listElement.replaceChildren(...values);
        this.listElement.hidden = isEmpty;
        this.emptyElement.hidden = !isEmpty;
    }

    set checkoutDisabled(value: TBasketView['checkoutDisabled']) {
        this.checkoutButton.disabled = value;
    }

    set total(value: TBasketView['total']) {
        this.priceElement.textContent = formatPrice(value);
    }
}
