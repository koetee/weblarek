import type { IOrderResult, TOrderRequestState } from '../../types';
import type { IEvents } from '../base/Events';

export class OrderRequest {
    private state: TOrderRequestState = 'idle';

    constructor(private readonly events: IEvents) {}

    getState(): TOrderRequestState {
        return this.state;
    }

    setState(state: TOrderRequestState): void {
        this.state = state;
        this.events.emit('order:changed');
    }

    complete(result: IOrderResult): void {
        this.state = 'idle';
        this.events.emit('order:completed', result);
    }
}
