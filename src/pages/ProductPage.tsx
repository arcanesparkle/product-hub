import { Link, useParams } from 'react-router-dom';
import { Image } from 'antd';
import StoreButtons from '../components/StoreButtons';
import { useI18n } from '../i18n/I18nProvider';
import { useProduct } from '../data/useProducts';

const platformName: Record<string, string> = {
  android: 'Android',
  ios: 'iOS',
  web: 'Web',
};

export default function ProductPage() {
  const { slug } = useParams();
  const { t } = useI18n();
  const product = useProduct(slug);

  if (!product) {
    return (
      <div className="wrap notfound">
        <h1>{t.notFoundTitle}</h1>
        <p>{t.notFoundBody}</p>
        <Link to="/">{t.notFoundBack}</Link>
      </div>
    );
  }

  const platforms = product.platforms.map((platform) => platformName[platform]).join(' / ');

  const specs = [
    { label: t.specVersion, value: product.version },
    { label: t.specSize, value: product.size },
    { label: t.specLanguage, value: product.languages },
    { label: t.specUpdated, value: product.updated },
  ];

  const info = [
    { label: t.infoCategory, value: product.categoryLabel },
    { label: t.infoPlatform, value: platforms || t.webFallback },
    { label: t.infoVersion, value: product.version },
    { label: t.infoDate, value: product.updated },
    { label: t.infoSize, value: product.size },
    { label: t.infoRequirement, value: product.requirement },
    { label: t.infoLanguage, value: product.languages },
    { label: t.infoPrice, value: product.price },
  ];

  return (
    <div className="wrap detail">
      <Link className="crumb" to="/">
        <span aria-hidden="true">‹</span> {t.back}
      </Link>

      <header className="detail-head">
        <img
          className="detail-icon"
          src={product.icon}
          alt={t.tileAlt(product.name)}
          width={128}
          height={128}
        />
        <div className="detail-title">
          <h1>{product.name}</h1>
          <p className="detail-sub">{product.subtitle}</p>
          <p className="detail-dev">
            {t.dev} <b>{product.developers}</b>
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
            <h2>{t.shots}</h2>
            <span>{t.shotsCount(product.gallery.length)}</span>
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
            <h2>{t.about}</h2>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>{t.release}</h2>
            <p className="release-meta">
              {t.releaseMeta(product.releaseNotes.version, product.releaseNotes.date)}
            </p>
            <ul className="release-list">
              {product.releaseNotes.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>{t.features}</h2>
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
            <h2>{t.privacy}</h2>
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
        <Link to="/">‹ {t.backFoot}</Link>
      </div>
    </div>
  );
}
