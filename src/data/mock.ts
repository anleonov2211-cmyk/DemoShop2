import type { Order, OrderStatus, Review } from "../types";

/* ── Отзывы: детерминированно подбираются под товар ───────────── */
const REVIEW_POOL: Review[] = [
  { author: "Алексей К.", rating: 5, text: "Пользуюсь уже месяц — ни одного нарекания. Качество сборки и скорость работы на высоте, доставили на следующий день.", date: "28 мая 2026" },
  { author: "Марина В.", rating: 5, text: "Брала в подарок мужу, он в восторге. Упаковка целая, всё оригинальное, чек и гарантия в комплекте.", date: "21 мая 2026" },
  { author: "Дмитрий С.", rating: 4, text: "Отличное устройство за свои деньги. Минус звезда за то, что хотелось бы комплект побогаче, но к самому товару вопросов нет.", date: "14 мая 2026" },
  { author: "Ольга П.", rating: 5, text: "Сравнивала с конкурентами и не прогадала. Консультант помог с выбором, оформление заняло пару минут.", date: "9 мая 2026" },
  { author: "Игорь Т.", rating: 5, text: "Второй заказ в этом магазине. Цены адекватные, товар всегда в наличии, статус заказа видно в личном кабинете.", date: "2 мая 2026" },
  { author: "Наталья Р.", rating: 4, text: "Всё отлично, работает как заявлено. Доставка чуть задержалась, но курьер предупредил заранее.", date: "25 апреля 2026" },
  { author: "Павел М.", rating: 5, text: "Топ за свои деньги. Активировался без проблем, гарантия официальная. Рекомендую этот магазин.", date: "18 апреля 2026" },
];

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export const reviewsFor = (productId: string): Review[] => {
  const h = hash(productId);
  return [0, 1, 2].map((i) => REVIEW_POOL[(h + i * 3) % REVIEW_POOL.length]);
};

/* ── Отзывы о магазине (главная) ──────────────────────────────── */
export const TESTIMONIALS = [
  {
    author: "Екатерина Л.",
    role: "Покупает технику Apple",
    text: "Заказала iPhone вечером — привезли утром следующего дня. Цена была ниже, чем у крупных сетей, плюс начислили бонусы. Теперь вся техника только отсюда.",
    rating: 5,
  },
  {
    author: "Сергей Б.",
    role: "Геймер со стажем",
    text: "Ловил PS5 Pro на старте продаж. Здесь была в наличии, когда у всех «ожидается». Оформление за две минуты, рассрочка без переплат.",
    rating: 5,
  },
  {
    author: "Анна Д.",
    role: "Выбирала ноутбук для работы",
    text: "Очень удобное сравнение моделей — наглядно увидела разницу между MacBook и XPS и выбрала осознанно, а не наугад. Сервис уровня.",
    rating: 5,
  },
];

/* ── Заказы для демо-админки и истории профиля ────────────────── */
export const MOCK_ORDERS: Order[] = [
  { id: "TR-10248", date: "10 июня 2026", customer: "Алексей Морозов", items: [{ name: "iPhone 16 Pro 256 ГБ", qty: 1 }, { name: "AirPods Pro 2", qty: 1 }], total: 139980, status: "new" },
  { id: "TR-10247", date: "10 июня 2026", customer: "Марина Соколова", items: [{ name: "Sony WH-1000XM5", qty: 1 }], total: 29990, status: "processing" },
  { id: "TR-10246", date: "9 июня 2026", customer: "Иван Крылов", items: [{ name: "PlayStation 5 Pro 2 ТБ", qty: 1 }, { name: "LG UltraGear 27\"", qty: 1 }], total: 152980, status: "shipped" },
  { id: "TR-10245", date: "9 июня 2026", customer: "Ольга Лебедева", items: [{ name: "MacBook Pro 14 M4 Pro", qty: 1 }], total: 219990, status: "shipped" },
  { id: "TR-10244", date: "8 июня 2026", customer: "Дмитрий Власов", items: [{ name: "Galaxy Watch 7 44 мм", qty: 2 }], total: 55980, status: "delivered" },
  { id: "TR-10243", date: "7 июня 2026", customer: "Анна Тихонова", items: [{ name: "Яндекс Станция Макс", qty: 1 }, { name: "Philips Hue Starter Kit", qty: 1 }], total: 49980, status: "delivered" },
  { id: "TR-10242", date: "6 июня 2026", customer: "Павел Громов", items: [{ name: "Keychron K8 Pro", qty: 1 }, { name: "MX Master 3S", qty: 1 }], total: 21980, status: "cancelled" },
];

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; tone: "ok" | "info" | "warn" | "muted" | "danger" }> = {
  new: { label: "Новый", tone: "info" },
  processing: { label: "В обработке", tone: "warn" },
  shipped: { label: "Доставляется", tone: "info" },
  delivered: { label: "Выполнен", tone: "ok" },
  cancelled: { label: "Отменён", tone: "danger" },
};

/* ── История заказов покупателя (личный кабинет) ──────────────── */
export const PROFILE_ORDERS: Order[] = [
  { id: "TR-9912", date: "26 мая 2026", customer: "Александр Петров", items: [{ name: "Sony WH-1000XM5", qty: 1 }], total: 29990, status: "delivered" },
  { id: "TR-9410", date: "3 апреля 2026", customer: "Александр Петров", items: [{ name: "MX Master 3S", qty: 1 }, { name: "Keychron K8 Pro", qty: 1 }], total: 21980, status: "delivered" },
  { id: "TR-8807", date: "14 февраля 2026", customer: "Александр Петров", items: [{ name: "Apple Watch Ultra 2", qty: 1 }], total: 79990, status: "delivered" },
];

/* ── Промокоды (mock) ─────────────────────────────────────────── */
export const PROMO_CODES: Record<string, number> = {
  WELCOME10: 10,
  TECHRA15: 15,
};

/* ── Данные аналитики для админки ─────────────────────────────── */
export const WEEK_REVENUE = [
  { day: "Пн", value: 412 },
  { day: "Вт", value: 538 },
  { day: "Ср", value: 471 },
  { day: "Чт", value: 689 },
  { day: "Пт", value: 824 },
  { day: "Сб", value: 947 },
  { day: "Вс", value: 762 },
];

export const TRAFFIC_SOURCES = [
  { name: "Поиск", percent: 42 },
  { name: "Реклама", percent: 27 },
  { name: "Соцсети", percent: 18 },
  { name: "Прямые заходы", percent: 13 },
];
