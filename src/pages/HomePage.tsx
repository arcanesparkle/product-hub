import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Link, useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import ProductTile from '../components/ProductTile';
import { products } from '../data/products';
import type { Category } from '../data/products';

type Filter = Category | 'all';

const filterLabel: Record<Filter, string> = {
  all: '全部产品',
  app: '应用',
  web: '网站',
};

export default function HomePage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState('');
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
  }, [filter, query]);

  const appCount = products.filter((product) => product.category === 'app').length;
  const webCount = products.filter((product) => product.category === 'web').length;

  let empty: string | null = null;
  if (visible.length === 0) {
    empty = query.trim()
      ? `没有找到与「${query.trim()}」相关的产品。`
      : filter === 'web'
        ? '网站还在准备中，做好后放上来。'
        : '这个分类暂时没有产品。';
  }

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Sparkle Future</span>
          <h1>
            Product <span>Hub</span>
          </h1>
          <p>应用与网站都放在这里：看介绍、看截图，按平台拿走下载和访问入口。</p>
          <div className="hero-actions">
            <Link className="btn-cyan" to="/?cat=app">
              应用
            </Link>
            <Link className="btn-pink" to="/?cat=web">
              网站
            </Link>
          </div>
          <div className="hero-stats">
            <span>
              <b>{appCount}</b> 个应用
            </span>
            <span>
              <b>{webCount}</b> 个网站
            </span>
            <span>更新于 2026 年 12 月</span>
          </div>
        </div>
      </section>

      <section className="catalog">
        <div className="section-head">
          <h2>
            {filterLabel[filter]}
            <span>{visible.length}</span>
          </h2>
          <Input
            className="search"
            variant="borderless"
            allowClear
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            prefix={<SearchOutlined />}
            placeholder="搜索产品"
            aria-label="搜索产品"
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
