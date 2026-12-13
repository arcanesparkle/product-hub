import { Link, useLocation, useSearchParams } from 'react-router-dom';

const navItems = [
  { label: '全部', cat: 'all', to: '/' },
  { label: '应用', cat: 'app', to: '/?cat=app' },
  { label: '网站', cat: 'web', to: '/?cat=web' },
];

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const current = pathname === '/' ? params.get('cat') ?? 'all' : '';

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
        <nav className="header-nav" aria-label="产品分类">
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
      </div>
    </header>
  );
}
