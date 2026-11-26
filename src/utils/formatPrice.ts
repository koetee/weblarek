const groupedPriceThreshold = 10000;
const groupedNumber = new Intl.NumberFormat('ru-RU');

export function formatPrice(price: number | null): string {
    if (price === null) return 'Бесценно';

    const amount = price >= groupedPriceThreshold ? groupedNumber.format(price) : price;
    return `${amount} синапсов`;
}
