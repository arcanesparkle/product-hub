import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>{t.footer}</span>
        <div className="footer-links">
          <Link to="/?cat=app">{t.navApp}</Link>
          <Link to="/?cat=web">{t.navWeb}</Link>
          <Link to="/">{t.navAll}</Link>
        </div>
      </div>
    </footer>
  );
}
