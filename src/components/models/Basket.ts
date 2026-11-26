import type { IProduct } from '../../types';
import type { IEvents } from '../base/Events';

export class Basket {
    private items: IProduct[] = [];

    constructor(private readonly events: IEvents) {}

    getItems(): IProduct[] {
        return [...this.items];
    }

    addItem(product: IProduct): void {
        if (product.price !== null && !this.hasItem(product.id)) {
            this.items.push(product);
            this.events.emit('basket:changed');
        }
    }

    removeItem(product: IProduct): void {
        if (this.hasItem(product.id)) {
            this.items = this.items.filter((item) => item.id !== product.id);
            this.events.emit('basket:changed');
        }
    }

    clear(): void {
        if (this.items.length > 0) {
            this.items = [];
            this.events.emit('basket:changed');
        }
    }

    getTotal(): number {
        return this.items.reduce((total, product) => total + (product.price ?? 0), 0);
    }

    getCount(): number {
        return this.items.length;
    }

    hasItem(id: IProduct['id']): boolean {
        return this.items.some((product) => product.id === id);
    }
}
