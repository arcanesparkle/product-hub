import { Link } from 'react-router-dom';
import type { Platform, Product } from '../data/products';

const platformLabel: Record<Platform, string> = {
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
};

export default function ProductTile({ product }: { product: Product }) {
  const platforms = product.platforms.map((platform) => platformLabel[platform]).join(' / ');
  const meta =
    product.category === 'web' ? `网站 · ${product.categoryLabel}` : `${platforms} · ${product.price}`;

  return (
    <Link to={`/p/${product.slug}`} className="tile">
      <div className="tile-head">
        <img
          className="tile-icon"
          src={product.icon}
          alt={`${product.name} 图标`}
          width={84}
          height={84}
        />
        <div>
          <h2>{product.name}</h2>
          <p className="tile-sub">{product.subtitle}</p>
        </div>
      </div>
      <p className="tile-summary">{product.summary}</p>
      <div className="tile-foot">
        <span className="tile-meta">{meta}</span>
        <span className="tile-more">
          查看详情
          <i aria-hidden="true">›</i>
        </span>
      </div>
    </Link>
  );
}
