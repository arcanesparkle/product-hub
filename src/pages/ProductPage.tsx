import { Link, useParams } from 'react-router-dom';
import { Image } from 'antd';
import StoreButtons from '../components/StoreButtons';
import { products } from '../data/products';

const platformName: Record<string, string> = {
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
};

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="wrap notfound">
        <h1>没有这个产品</h1>
        <p>链接可能已失效，回首页看全部产品。</p>
        <Link to="/">返回全部产品</Link>
      </div>
    );
  }

  const platforms = product.platforms.map((platform) => platformName[platform]).join(' / ');

  const specs = [
    { label: '版本', value: product.version },
    { label: '大小', value: product.size },
    { label: '语言', value: product.languages },
    { label: '更新', value: product.updated },
  ];

  const info = [
    { label: '类别', value: product.categoryLabel },
    { label: '平台', value: platforms || '网站' },
    { label: '版本', value: product.version },
    { label: '更新日期', value: product.updated },
    { label: '大小', value: product.size },
    { label: '系统要求', value: product.requirement },
    { label: '语言', value: product.languages },
    { label: '价格', value: product.price },
  ];

  return (
    <div className="wrap detail">
      <Link className="crumb" to="/">
        <span aria-hidden="true">‹</span> 全部产品
      </Link>

      <header className="detail-head">
        <img
          className="detail-icon"
          src={product.icon}
          alt={`${product.name} 图标`}
          width={128}
          height={128}
        />
        <div className="detail-title">
          <h1>{product.name}</h1>
          <p className="detail-sub">{product.subtitle}</p>
          <p className="detail-dev">
            开发者 <b>{product.developers}</b>
          </p>
        </div>
        <div className="detail-actions">
          <StoreButtons product={product} />
          {product.downloadNote && <p className="detail-note">{product.downloadNote}</p>}
        </div>
      </header>

      <dl className="spec">
        {specs.map((spec) => (
          <div className="spec-item" key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>

      {product.gallery.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <h2>截图</h2>
            <span>{product.gallery.length} 张</span>
          </div>
          <Image.PreviewGroup>
            <div className="gallery">
              {product.gallery.map((shot) => (
                <figure className="shot" key={shot.src}>
                  <Image src={shot.src} alt={shot.alt} />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Image.PreviewGroup>
        </section>
      )}

      <div className="detail-grid">
        <div className="prose">
          <section>
            <h2>简介</h2>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>本次更新</h2>
            <p className="release-meta">
              版本 {product.releaseNotes.version} · {product.releaseNotes.date}
            </p>
            <ul className="release-list">
              {product.releaseNotes.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>功能</h2>
            <dl className="features">
              {product.features.map((feature) => (
                <div key={feature.title}>
                  <dt>{feature.title}</dt>
                  <dd>{feature.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2>隐私与数据</h2>
            <ul className="privacy">
              {product.privacy.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="aside">
          <dl className="info-card">
            {info.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="detail-foot">
        <Link to="/">‹ 返回全部产品</Link>
      </div>
    </div>
  );
}
