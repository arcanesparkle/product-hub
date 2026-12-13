import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import type { Locale as AntdLocale } from 'antd/es/locale';
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';
import ruRU from 'antd/locale/ru_RU';
import frFR from 'antd/locale/fr_FR';
import App from './App';
import { siteTheme } from './theme';
import { I18nProvider, useI18n } from './i18n/I18nProvider';
import type { Locale } from './i18n/dictionary';
import './styles/global.css';

const antdLocales: Record<Locale, AntdLocale> = {
  zh: zhCN,
  en: enUS,
  ru: ruRU,
  fr: frFR,
};

function Root() {
  const { locale } = useI18n();
  return (
    <ConfigProvider theme={siteTheme} locale={antdLocales[locale]}>
      <HashRouter>
        <App />
      </HashRouter>
    </ConfigProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <Root />
    </I18nProvider>
  </React.StrictMode>,
);
