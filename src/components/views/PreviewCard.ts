import type { TPreviewCardData } from '../../types';
import { ensureElement } from '../../utils/utils';
import { IllustratedCard } from './IllustratedCard';

export class PreviewCard extends IllustratedCard<TPreviewCardData> {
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
