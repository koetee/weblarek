# Проектная работа "Веб-ларек"

https://github.com/koetee/weblarek

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — компоненты TypeScript
- src/components/base/ — папка с базовым кодом
- src/components/models/ — модели данных
- src/components/views/ — компоненты отображения

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Если файла `.env` ещё нет, скопируйте `.env.example` в `.env`. Переменная `VITE_API_ORIGIN` задаёт адрес учебного сервера.

Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`protected constructor(container: HTMLElement)` - принимает корневой DOM-элемент компонента.

Поля класса:  
`protected readonly container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - передаёт данные в сеттеры и возвращает корневой DOM-элемент. Без аргумента возвращает текущую разметку.\
`protected setImage(element: HTMLImageElement, src: string, alt?: string): void` - задаёт адрес и альтернативный текст изображения.


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`readonly baseUrl: string` - базовый адрес сервера\
`protected options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get<T extends object>(uri: string): Promise<T>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер\
`post<T extends object>(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<T>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.\
`protected handleResponse<T>(response: Response): Promise<T>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<EventName, Set<Subscriber>>` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (event?: object) => void` - возвращает обработчик, который объединяет данные вызова с `context` и отправляет событие.\
`off(event: EventName, callback: Subscriber): void` - удаляет обработчик события.\
`onAll(callback: (event: EmitterEvent) => void): void` - подписывает обработчик на все события.\
`offAll(): void` - удаляет все подписки.

`EventName` — `string | RegExp`, `Subscriber` — `Function`. `EmitterEvent` содержит `eventName: string` и `data: unknown`. `IEvents` задаёт методы `on`, `emit` и `trigger` для классов, использующих брокер.

## Данные

`IApi` описывает методы `get` и `post` класса `Api`. `ApiPostMethods` — `'POST' | 'PUT' | 'DELETE'`.

Объявления находятся в `src/types/index.ts`. Интерфейс `IProduct` описывает товар из каталога. Поле `image` содержит путь к изображению, а `price` — цену в синапсах или `null`, если товар недоступен.

```ts
interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}
```

Интерфейс `IBuyer` описывает способ оплаты, контактные данные и адрес доставки. Способ оплаты `card` означает оплату картой, `cash` — наличными.

```ts
type TPayment = 'card' | 'cash';

interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

type TBuyerData = Omit<IBuyer, 'payment'> & { payment: TPayment | null };
type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;
```

`TBuyerData` допускает `payment: null` до выбора оплаты. `TBuyerErrors` содержит сообщения для полей, которые нужно заполнить.

```ts
interface IProductList {
    total: number;
    items: IProduct[];
}

interface IOrder extends IBuyer {
    total: number;
    items: IProduct['id'][];
}

interface IOrderResult {
    id: string;
    total: IOrder['total'];
}
```

`IProductList` содержит количество товаров и массив каталога. `IOrder` добавляет к данным покупателя общую стоимость и идентификаторы выбранных товаров. `IOrderResult` содержит идентификатор заказа и подтверждённую стоимость.

### Данные компонентов

| Тип | Данные для отображения |
| --- | --- |
| `TCardData` | Название и цена из `IProduct`. |
| `TCatalogCardData` | `TCardData` с изображением и категорией. |
| `ICardActionView` | `buttonDisabled: boolean` для кнопки действия. |
| `TPreviewCardData` | `TCatalogCardData` и `ICardActionView` с описанием товара и `buttonText: string`. |
| `TBasketCardData` | `TCardData` и `ICardActionView` с номером строки `index: number`. |
| `IHeaderView` | Счётчик `count: number`. |
| `ICatalogView` | Разметка карточек `items: HTMLElement[]`. |
| `ITotalView` | Сумма `total: number`. |
| `TBasketView` | `ICatalogView` и `ITotalView` с состоянием кнопки `checkoutDisabled: boolean`. |
| `IModalView` | Содержимое окна `content: HTMLElement`. |
| `IFormView` | Доступность отправки `valid: boolean` и ошибки `errors: string`. |
| `TOrderFormView`, `TContactsFormView` | `IFormView` и поля из `TBuyerData`. В первой форме это оплата и адрес, во второй — почта и телефон. |

`TOrderRequestState` описывает состояние отправки заказа. `idle` — запроса нет, `pending` — запрос выполняется, `failed` — запрос завершился ошибкой.

## Модели данных

### Класс `Products`

Хранит каталог товаров и товар, выбранный для подробного просмотра. Конструктор `constructor(events: IEvents)` сохраняет брокер в поле `private readonly events: IEvents`.

**Поля класса**

- `private items: IProduct[]` — массив товаров, изначально пустой.
- `private selected: IProduct | null` — выбранный товар. Начальное значение — `null`.

**Методы класса**

- `setItems(items: IProduct[]): void` — заменяет каталог.
- `getItems(): IProduct[]` — возвращает копию массива каталога.
- `getItem(id: IProduct['id']): IProduct | undefined` — ищет товар по идентификатору.
- `setSelected(product: IProduct): void` — сохраняет выбранный товар.
- `getSelected(): IProduct | null` — возвращает выбранный товар или `null` до выбора.

### Класс `Basket`

Хранит товары, выбранные для покупки. Конструктор `constructor(events: IEvents)` сохраняет брокер в поле `private readonly events: IEvents`. Поле `private items: IProduct[]` хранит массив корзины, изначально пустой.

**Методы класса**

- `getItems(): IProduct[]` — возвращает копию массива корзины.
- `addItem(product: IProduct): void` — добавляет товар с ценой, если такого идентификатора ещё нет в корзине.
- `removeItem(product: IProduct): void` — удаляет товар по идентификатору.
- `clear(): void` — очищает корзину.
- `getTotal(): number` — возвращает общую стоимость товаров.
- `getCount(): number` — возвращает количество товаров.
- `hasItem(id: IProduct['id']): boolean` — проверяет наличие товара по идентификатору.

### Класс `Buyer`

Хранит и проверяет данные покупателя. Конструктор `constructor(events: IEvents)` сохраняет брокер в поле `private readonly events: IEvents`. Поле `private data: TBuyerData` хранит способ оплаты, почту, телефон и адрес. В начальном состоянии способ оплаты равен `null`, а текстовые поля содержат пустые строки.

**Методы класса**

- `setData(fields: Partial<TBuyerData>): void` — обновляет переданные поля. При пропуске поля или передаче `undefined` сохраняет его прежнее значение.
- `getData(): TBuyerData` — возвращает копию данных покупателя.
- `clear(): void` — сбрасывает поля до начальных значений.
- `validate(): TBuyerErrors` — возвращает сообщения об ошибках по незаполненным полям. Строка из одних пробелов считается пустой.

### Класс `OrderRequest`

Хранит состояние отправки заказа. `constructor(events: IEvents)` сохраняет брокер в `private readonly events: IEvents`. Поле `private state: TOrderRequestState` хранит текущее состояние.

- `getState(): TOrderRequestState` — возвращает состояние.
- `setState(state: TOrderRequestState): void` — обновляет состояние и отправляет `order:changed`.
- `complete(result: IOrderResult): void` — завершает запрос и отправляет `order:completed` с результатом.

## Слой коммуникации

### Класс `ShopApi`

Получает каталог и отправляет данные заказа через `Api`. Конструктор `constructor(api: IApi)` принимает клиент по интерфейсу `IApi` и сохраняет его в поле `private readonly api: IApi`.

**Методы класса**

- `getProducts(): Promise<IProductList>` — выполняет `GET /product/` и возвращает объект с каталогом.
- `createOrder(order: IOrder): Promise<IOrderResult>` — отправляет данные заказа через `POST /order/` и возвращает подтверждение.

## Компоненты представления

Компоненты принимают корневой DOM-элемент `container` и используют `render` базового класса `Component`. DOM-поля, указанные ниже, имеют модификаторы `private readonly`.

### Класс `Header`

Показывает счётчик. `constructor(container: HTMLElement, onOpenBasket: () => void)` связывает кнопку с открытием корзины.
Поля `counterElement: HTMLElement` и `basketButton: HTMLButtonElement` хранят счётчик и кнопку.
Сеттер `count: number` обновляет счётчик.

### Класс `Catalog`

Отображает каталог. `constructor(container: HTMLElement)` принимает контейнер галереи.
Сеттер `items: HTMLElement[]` заменяет карточки в галерее.

### Класс `Card<T extends TCardData>`

Общий класс карточек. `protected constructor(container: HTMLElement)` сохраняет `titleElement: HTMLElement` и `priceElement: HTMLElement`.
Сеттеры `title: string` и `price: number | null` выводят название и цену.

### Класс `IllustratedCard<T extends TCatalogCardData>`

Общий класс для карточек каталога и предпросмотра на основе `Card`. `protected constructor(container: HTMLElement)` сохраняет `categoryElement: HTMLElement` и `imageElement: HTMLImageElement`.
Сеттер `category: string` задаёт текст и оформление категории. Сеттер `image: string` задаёт адрес изображения.

### Класс `CatalogCard`

Карточка каталога на основе `IllustratedCard`. `constructor(container: HTMLElement, onSelect: () => void)` вызывает обработчик выбора по клику на карточку.

### Класс `PreviewCard`

Подробная карточка на основе `IllustratedCard`. `constructor(container: HTMLElement, onAction: () => void)` связывает кнопку с действием над выбранным товаром.
Поля `descriptionElement: HTMLElement` и `buttonElement: HTMLButtonElement` хранят описание и кнопку.
Сеттеры `description: string`, `buttonText: string` и `buttonDisabled: boolean` выводят описание, текст кнопки и её состояние.

### Класс `BasketCard`

Строка корзины на основе `Card`. `constructor(container: HTMLElement, onRemove: () => void)` связывает кнопку с удалением товара.
Поля `indexElement: HTMLElement` и `buttonElement: HTMLButtonElement` хранят номер строки и кнопку.
Сеттеры `index: number` и `buttonDisabled: boolean` задают номер строки и состояние кнопки.

### Класс `BasketView`

Показывает корзину. `constructor(container: HTMLElement, onCheckout: () => void)` отключает кнопку оформления при создании и связывает её с первым шагом оформления.
Поля `listElement: HTMLUListElement`, `emptyElement: HTMLElement`, `priceElement: HTMLElement` и `checkoutButton: HTMLButtonElement` хранят список, текст пустой корзины, сумму и кнопку.
Сеттеры `items: HTMLElement[]`, `total: number` и `checkoutDisabled: boolean` обновляют список или текст, сумму и состояние кнопки.

### Класс `Modal`

Общее модальное окно. `constructor(container: HTMLElement)` вызывает `close()` при клике на крестик или фон.
Поля `closeButton: HTMLButtonElement` и `contentElement: HTMLElement` хранят кнопку и область содержимого.
Сеттер `content: HTMLElement` заменяет содержимое. `open(content: HTMLElement): void` показывает его, `close(): void` закрывает окно и очищает содержимое.

### Класс `Form<T extends IFormView>`

Общий класс форм. `protected constructor(container: HTMLFormElement, events: IEvents, submitEvent: string)` отправляет событие при подтверждении формы, если кнопка отправки активна.
Поля `submitButton: HTMLButtonElement`, `errorMessage: HTMLElement` и `events: IEvents` хранят кнопку, элемент сообщения и брокер.

- `protected bindInput(input: HTMLInputElement, field: Exclude<keyof TBuyerData, 'payment'>): void` — подписывает поле на ввод.
- `protected setInputValue(input: HTMLInputElement, value: string): void` — обновляет значение поля.
- `protected emitChange(fields: Partial<TBuyerData>): void` — отправляет изменения полей.
- Сеттеры `valid: boolean` и `errors: string` задают доступность отправки и текст ошибки.

### Класс `OrderForm`

Форма оплаты и адреса на основе `Form`. `constructor(container: HTMLFormElement, events: IEvents)` привязывает поля к событиям.
Поля `cardButton: HTMLButtonElement`, `cashButton: HTMLButtonElement` и `addressInput: HTMLInputElement` хранят кнопки оплаты и поле адреса.
Сеттеры `payment: TPayment | null` и `address: string` обновляют выбор оплаты и адрес.

### Класс `ContactsForm`

Форма контактов на основе `Form`. `constructor(container: HTMLFormElement, events: IEvents)` привязывает поля к событиям.
Поля `emailInput: HTMLInputElement` и `phoneInput: HTMLInputElement` хранят поля почты и телефона.
Сеттеры `email: string` и `phone: string` обновляют их значения.

### Класс `OrderSuccess`

Подтверждение заказа. `constructor(container: HTMLElement, onClose: () => void)` связывает кнопку с закрытием окна.
Поля `descriptionElement: HTMLElement` и `closeButton: HTMLButtonElement` хранят сообщение и кнопку.
Сеттер `total: number` выводит подтверждённую сервером сумму.

## Презентер

В `src/main.ts` презентер обрабатывает события, обновляет модели и передаёт данные в представления. При запуске он запрашивает каталог через `ShopApi`. После подтверждения заказа сервером очищает корзину и данные покупателя и показывает подтверждение.

Модельные события обновляют содержимое корзины и формы. При открытии этих окон презентер передаёт в `Modal` готовую разметку из `render()`.

## События приложения

| Событие | Источник | Действие презентера |
| --- | --- | --- |
| `catalog:changed` | `Products` | Отображает каталог. |
| `product:selected` | `Products` | Открывает выбранную карточку. |
| `basket:changed` | `Basket` | Обновляет корзину и счётчик. |
| `buyer:changed` | `Buyer` | Обновляет значения и ошибки форм. |
| `product:select` | `CatalogCard` | Выбирает товар по полученному `id`. |
| `product:toggle` | `PreviewCard` | Добавляет или удаляет товар и закрывает карточку. |
| `basket:remove` | `BasketCard` | Удаляет товар по полученному `id`. |
| `basket:open` | `Header` | Открывает корзину. |
| `checkout:open` | `BasketView` | Открывает первый шаг оформления. |
| `checkout:change` | `OrderForm`, `ContactsForm` | Обновляет покупателя данными `Partial<TBuyerData>`. |
| `order:submit` | `OrderForm` | Открывает форму контактов. |
| `contacts:submit` | `ContactsForm` | Отправляет заказ через `ShopApi`. |
| `order:changed` | `OrderRequest` | Блокирует повторную отправку во время запроса и восстанавливает кнопки при сбое. |
| `order:completed` | `OrderRequest` | Очищает корзину и данные покупателя, показывает сумму из `IOrderResult`. |
| `modal:close` | `OrderSuccess` | Закрывает окно подтверждения. |
