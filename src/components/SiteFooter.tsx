import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© 2026 Product Hub · 由 Sparkle Future 制作</span>
        <div className="footer-links">
          <Link to="/?cat=app">应用</Link>
          <Link to="/?cat=web">网站</Link>
          <Link to="/">全部</Link>
        </div>
      </div>
    </footer>
  );
}
