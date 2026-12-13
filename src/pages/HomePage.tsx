import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Link, useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import ProductTile from '../components/ProductTile';
import { useI18n } from '../i18n/I18nProvider';
import { useProducts } from '../data/useProducts';

type Filter = 'all' | 'app' | 'web';

export default function HomePage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState('');
  const { t } = useI18n();
  const products = useProducts();

  const raw = params.get('cat');
  const filter: Filter = raw === 'app' || raw === 'web' ? raw : 'all';

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchCat = filter === 'all' || product.category === filter;
      const matchKeyword =
        keyword.length === 0 ||
        `${product.name} ${product.subtitle} ${product.summary}`.toLowerCase().includes(keyword);
      return matchCat && matchKeyword;
    });
  }, [filter, query, products]);

  const appCount = products.filter((product) => product.category === 'app').length;
  const webCount = products.filter((product) => product.category === 'web').length;

  const titleText =
    filter === 'app' ? t.catalogApp : filter === 'web' ? t.catalogWeb : t.catalogAll;

  let empty: string | null = null;
  if (visible.length === 0) {
    empty = query.trim()
      ? t.emptySearch(query.trim())
      : filter === 'web'
        ? t.emptyWeb
        : t.emptyNone;
  }

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Sparkle Future</span>
          <h1>
            Product <span>Hub</span>
          </h1>
          <p>{t.lead}</p>
          <div className="hero-actions">
            <Link className="btn-cyan" to="/?cat=app">
              {t.btnApp}
            </Link>
            <Link className="btn-pink" to="/?cat=web">
              {t.btnWeb}
            </Link>
          </div>
          <div className="hero-stats">
            <span>{t.statApps(appCount)}</span>
            <span>{t.statWebs(webCount)}</span>
            <span>{t.statUpdated}</span>
          </div>
        </div>
      </section>

      <section className="catalog">
        <div className="section-head">
          <h2>
            {titleText}
            <span>{visible.length}</span>
          </h2>
          <Input
            className="search"
            variant="borderless"
            allowClear
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            prefix={<SearchOutlined />}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
          />
        </div>

        {visible.length > 0 && (
          <div className="grid">
            {visible.map((product) => (
              <ProductTile key={product.slug} product={product} />
            ))}
          </div>
        )}

        {empty && (
          <p className="empty" role="status">
            {empty}
          </p>
        )}
      </section>
    </div>
  );
}
