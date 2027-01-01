import type { Category, Locale } from './knowledge-content';

type Labels = {
  title: string; description: string; empty: string; home: string; languages: string;
  breadcrumbs: string; sources: string; related: string; services: string;
  author: string; published: string; reviewed: string; landlord: string;
  categories: Record<Category, string>;
};

export const copy = {
  pl: {
    title: 'Baza wiedzy', description: 'Praktyczne informacje dla właścicieli nieruchomości w Warszawie.',
    empty: 'Aktualnie nie ma opublikowanych artykułów.', home: 'Strona główna', languages: 'Język strony',
    breadcrumbs: 'Ścieżka nawigacji', sources: 'Źródła', related: 'Powiązane artykuły', services: 'Powiązane usługi',
    author: 'Autor', published: 'Opublikowano', reviewed: 'Weryfikacja merytoryczna', landlord: 'Pośrednictwo w wynajmie',
    categories: { 'rental-market': 'Rynek i ceny najmu', preparation: 'Przygotowanie nieruchomości', screening: 'Weryfikacja najemców', agreements: 'Umowy i bezpieczeństwo', finance: 'Finanse i podatki', assistance: 'Obsługa najmu', reletting: 'Ponowny wynajem', sales: 'Sprzedaż nieruchomości' },
  },
  ru: {
    title: 'База знаний', description: 'Практическая информация для собственников недвижимости в Варшаве.',
    empty: 'Пока нет опубликованных статей.', home: 'Главная', languages: 'Язык сайта',
    breadcrumbs: 'Навигационная цепочка', sources: 'Источники', related: 'Связанные статьи', services: 'Связанные услуги',
    author: 'Автор', published: 'Опубликовано', reviewed: 'Проверка содержания', landlord: 'Посредничество при сдаче квартиры',
    categories: { 'rental-market': 'Рынок и стоимость аренды', preparation: 'Подготовка недвижимости', screening: 'Проверка арендаторов', agreements: 'Договоры и безопасность', finance: 'Финансы и налоги', assistance: 'Сопровождение аренды', reletting: 'Повторная сдача', sales: 'Продажа недвижимости' },
  },
  en: {
    title: 'Knowledge Base', description: 'Practical information for property owners in Warsaw.',
    empty: 'There are no published articles yet.', home: 'Home', languages: 'Website language',
    breadcrumbs: 'Breadcrumbs', sources: 'Sources', related: 'Related articles', services: 'Related services',
    author: 'Author', published: 'Published', reviewed: 'Substantive review', landlord: 'Letting brokerage',
    categories: { 'rental-market': 'Rental market and pricing', preparation: 'Property preparation', screening: 'Tenant screening', agreements: 'Agreements and protection', finance: 'Finance and taxes', assistance: 'Rental assistance', reletting: 'Reletting', sales: 'Property sales' },
  },
} satisfies Record<Locale, Labels>;

export const languageNames = { pl: 'Polski', ru: 'Русский', en: 'English' } as const;
