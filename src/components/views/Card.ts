import type { TBasketCardData, TCardData, TCatalogCardData, TPreviewCardData } from '../../types';
import { CDN_URL, categoryMap } from '../../utils/constants';
import { formatPrice } from '../../utils/formatPrice';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

const categories = Object.entries(categoryMap);

abstract class Card<T extends TCardData> extends Component<T> {
    private readonly titleElement: HTMLElement;
    private readonly priceElement: HTMLElement;
    private readonly categoryElement: HTMLElement | null;
    private readonly imageElement: HTMLImageElement | null;

    protected constructor(container: HTMLElement) {
        super(container);
        this.titleElement = ensureElement('.card__title', container);
        this.priceElement = ensureElement('.card__price', container);
        this.categoryElement = container.querySelector('.card__category');
        this.imageElement = container.querySelector('.card__image');
    }

    set title(value: TCardData['title']) {
        this.titleElement.textContent = value;
    }

    set price(value: TCardData['price']) {
        this.priceElement.textContent = formatPrice(value);
    }

    set category(value: TCatalogCardData['category']) {
        if (!this.categoryElement) return;

        this.categoryElement.textContent = value;
        for (const [category, modifier] of categories) {
            this.categoryElement.classList.toggle(modifier, category === value);
        }
    }

    set image(value: TCatalogCardData['image']) {
        if (this.imageElement) this.setImage(this.imageElement, `${CDN_URL}${value}`);
    }
}

export class CatalogCard extends Card<TCatalogCardData> {
    constructor(container: HTMLElement, onSelect: () => void) {
        super(container);
        container.addEventListener('click', onSelect);
    }
}

export class PreviewCard extends Card<TPreviewCardData> {
    private readonly descriptionElement: HTMLElement;
    private readonly buttonElement: HTMLButtonElement;

    constructor(container: HTMLElement, onAction: () => void) {
        super(container);
        this.descriptionElement = ensureElement('.card__text', container);
        this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', container);
        this.buttonElement.addEventListener('click', onAction);
    }

    set description(value: TPreviewCardData['description']) {
        this.descriptionElement.textContent = value;
    }

    set buttonText(value: TPreviewCardData['buttonText']) {
        this.buttonElement.textContent = value;
    }

    set buttonDisabled(value: TPreviewCardData['buttonDisabled']) {
        this.buttonElement.disabled = value;
    }
}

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
