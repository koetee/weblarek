import type { TOrderFormView, TPayment } from '../../types';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import { Form } from './Form';

const activePaymentClass = 'button_alt-active';

export class OrderForm extends Form<TOrderFormView> {
    private readonly cardButton: HTMLButtonElement;
    private readonly cashButton: HTMLButtonElement;
    private readonly addressInput: HTMLInputElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events, 'order:submit');
        this.cardButton = ensureElement<HTMLButtonElement>('button[name="card"]', container);
        this.cashButton = ensureElement<HTMLButtonElement>('button[name="cash"]', container);
        this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', container);

        this.cardButton.addEventListener('click', () => this.emitChange({ payment: 'card' }));
        this.cashButton.addEventListener('click', () => this.emitChange({ payment: 'cash' }));
        this.bindInput(this.addressInput, 'address');
    }

    set payment(value: TPayment | null) {
        this.cardButton.classList.toggle(activePaymentClass, value === 'card');
        this.cashButton.classList.toggle(activePaymentClass, value === 'cash');
    }

    set address(value: string) {
        this.setInputValue(this.addressInput, value);
    }
}
