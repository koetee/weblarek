import type { ICatalogView } from '../../types';
import { Component } from '../base/Component';

export class Catalog extends Component<ICatalogView> {
    constructor(container: HTMLElement) {
        super(container);
    }

    set items(values: ICatalogView['items']) {
        this.container.replaceChildren(...values);
    }
}
