/**
 * Единый источник контактов и настроек сайта.
 * TODO(Алихан): заменить значения с пометкой TODO на реальные данные компании
 * (телефон, WhatsApp, Instagram, адрес офиса) — они подставятся во все блоки сайта.
 */
export const site = {
  name: 'MAKAN TRAVEL',
  legacyName: 'Smart Travel',
  domain: 'makantravel.kz',
  legacyDomain: 'smart-travel.kz',
  url: 'https://makantravel.kz',
  tagline: 'Найдите своё место в мире',
  description:
    'MAKAN TRAVEL — туристическое агентство премиум-класса из Казахстана. Умра с сопровождением, отдых высокого класса, круизы и семейные путешествия. Ранее Smart Travel.',

  // TODO: реальный номер телефона
  phone: '+7 (700) 000-00-00',
  // TODO: номер WhatsApp в международном формате без «+» и пробелов
  whatsapp: '77000000000',
  email: 'info@makantravel.kz',
  // TODO: реальные ссылки соцсетей (пустая строка — иконка не выводится)
  instagram: 'https://instagram.com/makantravel.kz',
  telegram: '',
  // TODO: адрес офиса (пустая строка — блок адреса не выводится)
  address: '',
  hours: 'Ежедневно, 09:00–21:00',
} as const;

/** Пока в site.ts заглушки, телефон и WhatsApp на сайт не выводятся, а форма открывает письмо. */
export const hasPhone = !site.phone.includes('000-00-00');
export const hasWhatsapp = site.whatsapp !== '77000000000';

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

export function waHref(text = 'Здравствуйте! Хочу узнать о путешествии с MAKAN TRAVEL.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Форма заявки. Пока нет сервера, заявка открывается в WhatsApp готовым сообщением.
 * TODO(Алихан): если подключите сервис форм (Formspree, Getform, свой бэкенд), впишите адрес в endpoint —
 * тогда форма отправит данные туда и покажет подтверждение, а WhatsApp останется запасным вариантом.
 */
export const form = {
  endpoint: '',
};

/** Главное действие — одинаково в шапке, первом экране, форме и нижней панели телефона. */
export const primary = 'Подобрать тур';

export const nav = [
  { href: '#directions', label: 'Направления' },
  { href: '#umrah', label: 'Умра' },
  { href: '#selection', label: 'Выбор MAKAN' },
  { href: '#approach', label: 'Как мы работаем' },
  { href: '#faq', label: 'Вопросы' },
];
