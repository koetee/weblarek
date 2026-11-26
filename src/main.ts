import './scss/styles.scss';

import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { Basket } from './components/models/Basket';
import { Buyer } from './components/models/Buyer';
import { OrderRequest } from './components/models/OrderRequest';
import { Products } from './components/models/Products';
import { ShopApi } from './components/ShopApi';
import { BasketView } from './components/views/BasketView';
import { BasketCard, CatalogCard, PreviewCard } from './components/views/Card';
import { Catalog } from './components/views/Catalog';
import { ContactsForm } from './components/views/ContactsForm';
import { Header } from './components/views/Header';
import { Modal } from './components/views/Modal';
import { OrderForm } from './components/views/OrderForm';
import { OrderSuccess } from './components/views/OrderSuccess';
import type { IOrder, IProduct, TBuyerData } from './types';
import { API_URL } from './utils/constants';
import { cloneTemplate, ensureElement } from './utils/utils';

const events = new EventEmitter();
const products = new Products(events);
const basket = new Basket(events);
const buyer = new Buyer(events);
const orderRequest = new OrderRequest(events);
const shopApi = new ShopApi(new Api(API_URL));

const catalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const basketCardTemplate = ensureElement<HTMLTemplateElement>('#card-basket');
const header = new Header(ensureElement<HTMLElement>('.header'), () => events.emit('basket:open'));
const catalog = new Catalog(ensureElement<HTMLElement>('.gallery'));
const preview = new PreviewCard(cloneTemplate('#card-preview'), () => events.emit('product:toggle'));
const basketView = new BasketView(cloneTemplate('#basket'), () => events.emit('checkout:open'));
const modal = new Modal(ensureElement<HTMLElement>('#modal-container'), () => events.emit('modal:close'));
const orderForm = new OrderForm(cloneTemplate<HTMLFormElement>('#order'), events);
const contactsForm = new ContactsForm(cloneTemplate<HTMLFormElement>('#contacts'), events);
const orderSuccess = new OrderSuccess(cloneTemplate('#success'), () => events.emit('modal:close'));

function renderBasket(): HTMLElement {
    const orderPending = orderRequest.getState() === 'pending';
    const items = basket.getItems().map(({ id, title, price }, index) => {
        const card = new BasketCard(cloneTemplate(basketCardTemplate), () => {
            events.emit('basket:remove', { id });
        });
        return card.render({ title, price, index: index + 1, buttonDisabled: orderPending });
    });

    return basketView.render({
        items,
        total: basket.getTotal(),
        checkoutDisabled: items.length === 0 || orderPending,
    });
}

function renderCheckout(requestError = ''): void {
    const { payment, address, email, phone } = buyer.getData();
    const errors = buyer.validate();
    const orderErrors = [errors.payment, errors.address].filter(Boolean).join('. ');
    const contactsErrors = [errors.email, errors.phone].filter(Boolean).join('. ');

    orderForm.render({ payment, address, valid: !orderErrors, errors: orderErrors });
    contactsForm.render({
        email,
        phone,
        valid: !contactsErrors && orderRequest.getState() !== 'pending',
        errors: contactsErrors || requestError,
    });
}

events.on('catalog:changed', () => {
    const items = products.getItems().map(({ id, title, price, image, category }) => {
        const card = new CatalogCard(cloneTemplate(catalogTemplate), () => {
            events.emit('product:select', { id });
        });
        return card.render({ title, price, image, category });
    });

    catalog.render({ items });
});

events.on<Pick<IProduct, 'id'>>('product:select', ({ id }) => {
    const product = products.getItem(id);
    if (product) products.setSelected(product);
});

events.on('product:selected', () => {
    const product = products.getSelected();
    if (!product) return;

    const { id, title, price, image, category, description } = product;
    let buttonText = 'Купить';
    if (price === null) {
        buttonText = 'Недоступно';
    } else if (basket.hasItem(id)) {
        buttonText = 'Удалить из корзины';
    }

    modal.open(preview.render({
        title, price, image, category, description, buttonText,
        buttonDisabled: price === null || orderRequest.getState() === 'pending',
    }));
});

events.on('product:toggle', () => {
    const product = products.getSelected();
    if (!product || product.price === null || orderRequest.getState() === 'pending') return;

    if (basket.hasItem(product.id)) {
        basket.removeItem(product);
    } else {
        basket.addItem(product);
    }
    modal.close();
});

events.on<Pick<IProduct, 'id'>>('basket:remove', ({ id }) => {
    const product = products.getItem(id);
    if (product && orderRequest.getState() !== 'pending') basket.removeItem(product);
});

events.on('basket:changed', () => {
    header.render({ count: basket.getCount() });
    renderBasket();
});

events.on('basket:open', () => modal.open(renderBasket()));

events.on('checkout:open', () => {
    if (basket.getCount() === 0 || orderRequest.getState() === 'pending') return;

    renderCheckout();
    modal.open(orderForm.render());
});

events.on<Partial<TBuyerData>>('checkout:change', (fields) => buyer.setData(fields));
events.on('buyer:changed', () => renderCheckout());

events.on('order:submit', () => {
    const { payment, address } = buyer.validate();
    if (payment || address) return;

    modal.open(contactsForm.render());
});

events.on('contacts:submit', async () => {
    const { payment, address, email, phone } = buyer.getData();
    const items = basket.getItems().map(({ id }) => id);
    if (orderRequest.getState() === 'pending' || items.length === 0 || !payment || Object.keys(buyer.validate()).length > 0) return;

    const order: IOrder = { payment, address, email, phone, items, total: basket.getTotal() };
    orderRequest.setState('pending');

    try {
        const { total } = await shopApi.createOrder(order);
        orderRequest.setState('idle');
        basket.clear();
        buyer.clear();
        modal.open(orderSuccess.render({ total }));
    } catch {
        orderRequest.setState('failed');
    }
});

events.on('order:changed', () => {
    const state = orderRequest.getState();
    if (state === 'pending') {
        renderCheckout();
    } else if (state === 'failed') {
        renderBasket();
        preview.buttonDisabled = products.getSelected()?.price === null;
        renderCheckout('Не удалось оформить заказ. Попробуйте ещё раз.');
    }
});

events.on('modal:close', () => modal.close());

shopApi.getProducts()
    .then(({ items }) => products.setItems(items))
    .catch((error: unknown) => {
        console.error('Не удалось загрузить каталог', error);
    });
