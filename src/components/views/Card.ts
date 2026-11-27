import type { TCardData } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export abstract class Card<T extends TCardData> extends Component<T> {
    private readonly titleElement: HTMLElement;
    private readonly priceElement: HTMLElement;

    protected constructor(container: HTMLElement) {
        super(container);
        this.titleElement = ensureElement('.card__title', container);
        this.priceElement = ensureElement('.card__price', container);
    }

    set title(value: TCardData['title']) {
        this.titleElement.textContent = value;
    }

    set price(value: TCardData['price']) {
        this.priceElement.textContent = formatPrice(value);
    }
}
