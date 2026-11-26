import type { TContactsFormView } from '../../types';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import { Form } from './Form';

export class ContactsForm extends Form<TContactsFormView> {
    private readonly emailInput: HTMLInputElement;
    private readonly phoneInput: HTMLInputElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events, 'contacts:submit');
        this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', container);
        this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', container);

        this.bindInput(this.emailInput, 'email');
        this.bindInput(this.phoneInput, 'phone');
    }

    set email(value: string) {
        this.setInputValue(this.emailInput, value);
    }

    set phone(value: string) {
        this.setInputValue(this.phoneInput, value);
    }
}
