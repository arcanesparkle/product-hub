import { useMemo } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { localize, productRecords } from './products';
import type { Product } from './products';

/** 按当前语言返回整份产品列表 */
export function useProducts(): Product[] {
  const { locale } = useI18n();
  return useMemo(() => productRecords.map((record) => localize(record, locale)), [locale]);
}

/** 按 slug 取单个产品；找不到返回 undefined */
export function useProduct(slug: string | undefined): Product | undefined {
  const products = useProducts();
  return useMemo(() => products.find((item) => item.slug === slug), [products, slug]);
}
