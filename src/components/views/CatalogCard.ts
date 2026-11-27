import type { TCatalogCardData } from '../../types';
import { IllustratedCard } from './IllustratedCard';

export class CatalogCard extends IllustratedCard<TCatalogCardData> {
    constructor(container: HTMLElement, onSelect: () => void) {
        super(container);
        container.addEventListener('click', onSelect);
    }
}
