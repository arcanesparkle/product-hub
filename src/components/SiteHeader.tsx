import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Dropdown } from 'antd';
import { CheckOutlined, GlobalOutlined } from '@ant-design/icons';
import { LOCALES, useI18n } from '../i18n/I18nProvider';

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const { t, locale, setLocale } = useI18n();
  const current = pathname === '/' ? params.get('cat') ?? 'all' : '';
  const active = LOCALES.find((item) => item.code === locale) ?? LOCALES[1];

  const navItems = [
    { label: t.navAll, cat: 'all', to: '/' },
    { label: t.navApp, cat: 'app', to: '/?cat=app' },
    { label: t.navWeb, cat: 'web', to: '/?cat=web' },
  ];

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          Product Hub
        </Link>
        <div className="header-right">
          <nav className="header-nav" aria-label={t.navAria}>
            {navItems.map((item) => (
              <Link
                key={item.cat}
                to={item.to}
                className={current === item.cat ? 'nav-link is-current' : 'nav-link'}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Dropdown
            trigger={['click']}
            placement="bottomRight"
            menu={{
              selectedKeys: [locale],
              items: LOCALES.map((item) => ({
                key: item.code,
                label: (
                  <span className="lang-option">
                    <span>{item.label}</span>
                    {item.code === locale && <CheckOutlined />}
                  </span>
                ),
              })),
              onClick: ({ key }) => setLocale(key as typeof locale),
            }}
          >
            <button type="button" className="lang-switch" aria-label={t.langAria} title={t.langAria}>
              <GlobalOutlined />
              <span>{active.short}</span>
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
