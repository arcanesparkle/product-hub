export type Locale = 'zh' | 'en' | 'ru' | 'fr';

export const LOCALES: { code: Locale; label: string; short: string; htmlLang: string }[] = [
  { code: 'zh', label: '中文', short: '中', htmlLang: 'zh-CN' },
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
  { code: 'ru', label: 'Русский', short: 'RU', htmlLang: 'ru' },
  { code: 'fr', label: 'Français', short: 'FR', htmlLang: 'fr' },
];

export interface UiStrings {
  navAria: string;
  navAll: string;
  navApp: string;
  navWeb: string;
  lead: string;
  btnApp: string;
  btnWeb: string;
  statApps: (n: number) => string;
  statWebs: (n: number) => string;
  statUpdated: string;
  catalogAll: string;
  catalogApp: string;
  catalogWeb: string;
  searchPlaceholder: string;
  searchAria: string;
  emptySearch: (q: string) => string;
  emptyWeb: string;
  emptyNone: string;
  tileAlt: (name: string) => string;
  tileMore: string;
  viewWeb: string;
  soon: string;
  back: string;
  backFoot: string;
  dev: string;
  shots: string;
  shotsCount: (n: number) => string;
  about: string;
  release: string;
  releaseMeta: (version: string, date: string) => string;
  features: string;
  privacy: string;
  specVersion: string;
  specSize: string;
  specLanguage: string;
  specUpdated: string;
  infoCategory: string;
  infoPlatform: string;
  infoVersion: string;
  infoDate: string;
  infoSize: string;
  infoRequirement: string;
  infoLanguage: string;
  infoPrice: string;
  webFallback: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundBack: string;
  footer: string;
  langAria: string;
}

export const ui: Record<Locale, UiStrings> = {
  zh: {
    navAria: '产品分类',
    navAll: '全部',
    navApp: '应用',
    navWeb: '网站',
    lead: '应用与网站都放在这里：看介绍、看截图，按平台拿走下载和访问入口。',
    btnApp: '应用',
    btnWeb: '网站',
    statApps: (n) => `${n} 个应用`,
    statWebs: (n) => `${n} 个网站`,
    statUpdated: '更新于 2026 年 12 月',
    catalogAll: '全部产品',
    catalogApp: '应用',
    catalogWeb: '网站',
    searchPlaceholder: '搜索产品',
    searchAria: '搜索产品',
    emptySearch: (q) => `没有找到与「${q}」相关的产品。`,
    emptyWeb: '网站还在准备中，做好后放上来。',
    emptyNone: '这个分类暂时没有产品。',
    tileAlt: (name) => `${name} 图标`,
    tileMore: '查看详情',
    viewWeb: '访问网站',
    soon: '即将上架',
    back: '全部产品',
    backFoot: '返回全部产品',
    dev: '开发者',
    shots: '截图',
    shotsCount: (n) => `${n} 张`,
    about: '简介',
    release: '本次更新',
    releaseMeta: (version, date) => `版本 ${version} · ${date}`,
    features: '功能',
    privacy: '隐私与数据',
    specVersion: '版本',
    specSize: '大小',
    specLanguage: '语言',
    specUpdated: '更新',
    infoCategory: '类别',
    infoPlatform: '平台',
    infoVersion: '版本',
    infoDate: '更新日期',
    infoSize: '大小',
    infoRequirement: '系统要求',
    infoLanguage: '语言',
    infoPrice: '价格',
    webFallback: '网站',
    notFoundTitle: '没有这个产品',
    notFoundBody: '链接可能已失效，回首页看全部产品。',
    notFoundBack: '返回全部产品',
    footer: '© 2026 Product Hub · 由 Sparkle Future 制作',
    langAria: '切换语言',
  },
  en: {
    navAria: 'Product categories',
    navAll: 'All',
    navApp: 'Apps',
    navWeb: 'Websites',
    lead: 'Apps and websites in one place — read the intro, look at the screenshots, take the download or open the site for your platform.',
    btnApp: 'Apps',
    btnWeb: 'Websites',
    statApps: (n) => `${n} app${n === 1 ? '' : 's'}`,
    statWebs: (n) => `${n} website${n === 1 ? '' : 's'}`,
    statUpdated: 'Updated December 2026',
    catalogAll: 'All products',
    catalogApp: 'Apps',
    catalogWeb: 'Websites',
    searchPlaceholder: 'Search products',
    searchAria: 'Search products',
    emptySearch: (q) => `No products match “${q}”.`,
    emptyWeb: 'Websites are still in the works — they will appear here.',
    emptyNone: 'No products in this category yet.',
    tileAlt: (name) => `${name} icon`,
    tileMore: 'View details',
    viewWeb: 'Visit website',
    soon: 'coming soon',
    back: 'All products',
    backFoot: 'Back to all products',
    dev: 'Developer',
    shots: 'Screenshots',
    shotsCount: (n) => `${n} shot${n === 1 ? '' : 's'}`,
    about: 'About',
    release: 'What’s new',
    releaseMeta: (version, date) => `Version ${version} · ${date}`,
    features: 'Features',
    privacy: 'Privacy and data',
    specVersion: 'Version',
    specSize: 'Size',
    specLanguage: 'Languages',
    specUpdated: 'Updated',
    infoCategory: 'Category',
    infoPlatform: 'Platform',
    infoVersion: 'Version',
    infoDate: 'Updated',
    infoSize: 'Size',
    infoRequirement: 'Requires',
    infoLanguage: 'Languages',
    infoPrice: 'Price',
    webFallback: 'Website',
    notFoundTitle: 'Product not found',
    notFoundBody: 'The link may be out of date. Go back home to browse everything.',
    notFoundBack: 'Back to all products',
    footer: '© 2026 Product Hub · Made by Sparkle Future',
    langAria: 'Change language',
  },
  ru: {
    navAria: 'Категории продуктов',
    navAll: 'Все',
    navApp: 'Приложения',
    navWeb: 'Сайты',
    lead: 'Приложения и сайты в одном месте: описание, скриншоты, ссылки на скачивание и переход на сайт для вашей платформы.',
    btnApp: 'Приложения',
    btnWeb: 'Сайты',
    statApps: (n) => `Приложений: ${n}`,
    statWebs: (n) => `Сайтов: ${n}`,
    statUpdated: 'Обновлено в декабре 2026',
    catalogAll: 'Все продукты',
    catalogApp: 'Приложения',
    catalogWeb: 'Сайты',
    searchPlaceholder: 'Поиск продуктов',
    searchAria: 'Поиск продуктов',
    emptySearch: (q) => `По запросу «${q}» ничего не найдено.`,
    emptyWeb: 'Сайты ещё в работе — скоро появятся здесь.',
    emptyNone: 'В этой категории пока нет продуктов.',
    tileAlt: (name) => `Иконка ${name}`,
    tileMore: 'Подробнее',
    viewWeb: 'Открыть сайт',
    soon: 'скоро',
    back: 'Все продукты',
    backFoot: 'Вернуться ко всем продуктам',
    dev: 'Разработчик',
    shots: 'Скриншоты',
    shotsCount: (n) => `${n} шт.`,
    about: 'Описание',
    release: 'Что нового',
    releaseMeta: (version, date) => `Версия ${version} · ${date}`,
    features: 'Возможности',
    privacy: 'Приватность и данные',
    specVersion: 'Версия',
    specSize: 'Размер',
    specLanguage: 'Языки',
    specUpdated: 'Обновлено',
    infoCategory: 'Категория',
    infoPlatform: 'Платформа',
    infoVersion: 'Версия',
    infoDate: 'Обновлено',
    infoSize: 'Размер',
    infoRequirement: 'Требования',
    infoLanguage: 'Языки',
    infoPrice: 'Цена',
    webFallback: 'Сайт',
    notFoundTitle: 'Продукт не найден',
    notFoundBody: 'Возможно, ссылка устарела. Вернитесь на главную, чтобы увидеть все продукты.',
    notFoundBack: 'Вернуться ко всем продуктам',
    footer: '© 2026 Product Hub · Сделано Sparkle Future',
    langAria: 'Сменить язык',
  },
  fr: {
    navAria: 'Catégories de produits',
    navAll: 'Tout',
    navApp: 'Applications',
    navWeb: 'Sites',
    lead: 'Applications et sites au même endroit : présentation, captures d’écran, téléchargement ou accès au site selon votre plateforme.',
    btnApp: 'Applications',
    btnWeb: 'Sites',
    statApps: (n) => `${n} application${n > 1 ? 's' : ''}`,
    statWebs: (n) => `${n} site${n > 1 ? 's' : ''}`,
    statUpdated: 'Mis à jour en décembre 2026',
    catalogAll: 'Tous les produits',
    catalogApp: 'Applications',
    catalogWeb: 'Sites',
    searchPlaceholder: 'Rechercher un produit',
    searchAria: 'Rechercher un produit',
    emptySearch: (q) => `Aucun produit ne correspond à « ${q} ».`,
    emptyWeb: 'Les sites arrivent bientôt — ils apparaîtront ici.',
    emptyNone: 'Aucun produit dans cette catégorie pour l’instant.',
    tileAlt: (name) => `Icône ${name}`,
    tileMore: 'Voir la fiche',
    viewWeb: 'Ouvrir le site',
    soon: 'bientôt',
    back: 'Tous les produits',
    backFoot: 'Retour à tous les produits',
    dev: 'Développeur',
    shots: 'Captures',
    shotsCount: (n) => `${n} captures`,
    about: 'Présentation',
    release: 'Nouveautés',
    releaseMeta: (version, date) => `Version ${version} · ${date}`,
    features: 'Fonctionnalités',
    privacy: 'Confidentialité et données',
    specVersion: 'Version',
    specSize: 'Taille',
    specLanguage: 'Langues',
    specUpdated: 'Mise à jour',
    infoCategory: 'Catégorie',
    infoPlatform: 'Plateforme',
    infoVersion: 'Version',
    infoDate: 'Mise à jour',
    infoSize: 'Taille',
    infoRequirement: 'Configuration',
    infoLanguage: 'Langues',
    infoPrice: 'Prix',
    webFallback: 'Site web',
    notFoundTitle: 'Produit introuvable',
    notFoundBody: 'Le lien n’est peut-être plus valide. Revenez à l’accueil pour voir tous les produits.',
    notFoundBack: 'Retour à tous les produits',
    footer: '© 2026 Product Hub · Réalisé par Sparkle Future',
    langAria: 'Changer de langue',
  },
};
