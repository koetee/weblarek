import type { ITotalView } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class OrderSuccess extends Component<ITotalView> {
    private readonly descriptionElement: HTMLElement;
    private readonly closeButton: HTMLButtonElement;

    constructor(container: HTMLElement, onClose: () => void) {
        super(container);
        this.descriptionElement = ensureElement('.order-success__description', container);
        this.closeButton = ensureElement<HTMLButtonElement>('.order-success__close', container);
        this.closeButton.addEventListener('click', onClose);
    }

    set total(value: ITotalView['total']) {
        this.descriptionElement.textContent = `Списано ${formatPrice(value)}`;
    }
}
