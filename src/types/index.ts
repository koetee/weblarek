export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export type TPayment = 'card' | 'cash';

export interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

export type TBuyerData = Omit<IBuyer, 'payment'> & { payment: TPayment | null };
export type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;

export interface IProductList {
    total: number;
    items: IProduct[];
}

export interface IOrder extends IBuyer {
    total: number;
    items: IProduct['id'][];
}

export interface IOrderResult {
    id: string;
    total: IOrder['total'];
}

export type TOrderRequestState = 'idle' | 'pending' | 'failed';

export type TCardData = Pick<IProduct, 'title' | 'price'>;
export type TCatalogCardData = TCardData & Pick<IProduct, 'image' | 'category'>;
export type TPreviewCardData = TCatalogCardData & Pick<IProduct, 'description'> & ICardActionView & {
    buttonText: string;
};
export type TBasketCardData = TCardData & ICardActionView & { index: number };

export interface ICardActionView {
    buttonDisabled: boolean;
}

export interface IHeaderView {
    count: number;
}

export interface ICatalogView {
    items: HTMLElement[];
}

export interface ITotalView {
    total: number;
}

export type TBasketView = ICatalogView & ITotalView & { checkoutDisabled: boolean };

export interface IModalView {
    content: HTMLElement;
}

export interface IFormView {
    valid: boolean;
    errors: string;
}

export type TOrderFormView = IFormView & Pick<TBuyerData, 'payment' | 'address'>;
export type TContactsFormView = IFormView & Pick<TBuyerData, 'email' | 'phone'>;
