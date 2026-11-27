import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import type { IFormView, TBuyerData } from '../../types';
import { ensureElement } from '../../utils/utils';

export abstract class Form<T extends IFormView> extends Component<T> {
    private readonly submitButton: HTMLButtonElement;
    private readonly errorMessage: HTMLElement;

    protected constructor(
        container: HTMLFormElement,
        private readonly events: IEvents,
        submitEvent: string,
    ) {
        super(container);
        this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', container);
        this.errorMessage = ensureElement('.form__errors', container);

        container.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!this.submitButton.disabled) this.events.emit(submitEvent);
        });
    }

    protected bindInput(input: HTMLInputElement, field: Exclude<keyof TBuyerData, 'payment'>): void {
        input.addEventListener('input', () => this.emitChange({ [field]: input.value }));
    }

    protected setInputValue(input: HTMLInputElement, value: string): void {
        if (input.value !== value) {
            input.value = value;
        }
    }

    protected emitChange(fields: Partial<TBuyerData>): void {
        this.events.emit('checkout:change', fields);
    }

    set valid(value: boolean) {
        this.submitButton.disabled = !value;
    }

    set errors(value: string) {
        this.errorMessage.textContent = value;
    }
}
