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

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

export function waHref(text = 'Здравствуйте! Хочу узнать о путешествии с MAKAN TRAVEL.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: '/#directions', label: 'Направления' },
  { href: '/umrah', label: 'Умра' },
  { href: '/#selection', label: 'Выбор MAKAN' },
  { href: '/#app', label: 'Приложение' },
  { href: '/#contact', label: 'Контакты' },
];
