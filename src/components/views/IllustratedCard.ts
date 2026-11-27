import type { TCatalogCardData } from '../../types';
import { CDN_URL, categoryMap } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';
import { Card } from './Card';

const categories = Object.entries(categoryMap);

export abstract class IllustratedCard<T extends TCatalogCardData> extends Card<T> {
    private readonly categoryElement: HTMLElement;
    private readonly imageElement: HTMLImageElement;

    protected constructor(container: HTMLElement) {
        super(container);
        this.categoryElement = ensureElement('.card__category', container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
    }

    set category(value: TCatalogCardData['category']) {
        this.categoryElement.textContent = value;
        for (const [category, modifier] of categories) {
            this.categoryElement.classList.toggle(modifier, category === value);
        }
    }

    set image(value: TCatalogCardData['image']) {
        this.setImage(this.imageElement, `${CDN_URL}${value}`);
    }
}
