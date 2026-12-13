import { AndroidFilled, AppleFilled, GlobalOutlined } from '@ant-design/icons';
import type { ReactNode } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import type { Platform, Product } from '../data/products';

export default function StoreButtons({ product }: { product: Product }) {
  const { t } = useI18n();

  if (product.platforms.length === 0) {
    return null;
  }

  const storeMeta: Record<Platform, { label: string; icon: ReactNode }> = {
    android: { label: 'Google Play', icon: <AndroidFilled /> },
    ios: { label: 'App Store', icon: <AppleFilled /> },
    web: { label: t.viewWeb, icon: <GlobalOutlined /> },
  };

  return (
    <div className="store">
      {product.platforms.map((platform) => {
        const meta = storeMeta[platform];
        const url = product.links[platform];

        if (url) {
          return (
            <a key={platform} className="btn-pill is-live" href={url} target="_blank" rel="noreferrer">
              {meta.icon}
              <span>{meta.label}</span>
            </a>
          );
        }

        return (
          <span key={platform} className="btn-pill is-soon">
            {meta.icon}
            <span>
              {meta.label} · {t.soon}
            </span>
          </span>
        );
      })}
    </div>
  );
}
