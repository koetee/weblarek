import type { IModalView } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

const activeClass = 'modal_active';

export class Modal extends Component<IModalView> {
    private readonly closeButton: HTMLButtonElement;
    private readonly contentElement: HTMLElement;

    constructor(container: HTMLElement, onClose: () => void) {
        super(container);
        this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', container);
        this.contentElement = ensureElement('.modal__content', container);
        this.closeButton.addEventListener('click', onClose);
        container.addEventListener('click', (event) => {
            if (event.target === container) onClose();
        });
    }

    set content(value: IModalView['content']) {
        this.contentElement.replaceChildren(value);
    }

    open(content: IModalView['content']): void {
        this.content = content;
        this.container.classList.add(activeClass);
    }

    close(): void {
        this.container.classList.remove(activeClass);
        this.contentElement.replaceChildren();
    }
}
