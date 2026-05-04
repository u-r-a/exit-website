import { NavLink, Outlet, useLocation } from 'react-router-dom'
import './Layout.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/info', label: 'Details' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/about', label: 'About' },
  { to: '/register', label: 'Register' },
]

export default function Layout() {
  const location = useLocation()

  return (
    <div className="app-root">
      <div className="page-shell">
        <header className="site-header">
          <NavLink className="brand" to="/" aria-label="EXIT contest page">
            <span className="brand-mark">EXIT</span>
            <span className="brand-copy">
              <strong>Exeter Informatics Tournament</strong>
              <span>Exeter Computing Club</span>
            </span>
          </NavLink>
          <nav className="site-nav" aria-label="Primary">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' is-active' : ''}`
                }
                to={to}
                end={to === '/'}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="page-content">
          <div className="main-inner">
            <Outlet />
          </div>
        </main>
      </div>

      <footer className="site-footer" role="contentinfo">
        <div className="site-footer-inner">
          <div className="site-footer-grid">
            <section className="site-footer-col">
              <h2 className="site-footer-heading">Contact</h2>
              <p className="site-footer-email-row">
                <span className="site-footer-email-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.708 2.825L15 11.105V5.383zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741zM1 11.105l4.708-2.897L1 5.383v5.722z" />
                  </svg>
                </span>
                <a className="site-footer-email" href="mailto:exeterecc@gmail.com">exeterecc@gmail.com</a>
              </p>
              <ul className="site-footer-social">
                <li>
                  <a className="footer-social-link" href="https://discord.gg/" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                    <img className="footer-social-img" src="https://cdn.simpleicons.org/discord/454039" alt="" width="22" height="22" loading="lazy" />
                  </a>
                </li>
                <li>
                  <a className="footer-social-link" href="https://github.com/ECC-Project-Group" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <img className="footer-social-img" src="https://cdn.simpleicons.org/github/454039" alt="" width="22" height="22" loading="lazy" />
                  </a>
                </li>
                <li>
                  <a className="footer-social-link" href="https://www.instagram.com/peacomputingclub/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <img className="footer-social-img" src="https://cdn.simpleicons.org/instagram/454039" alt="" width="22" height="22" loading="lazy" />
                  </a>
                </li>
                <li>
                  <a className="footer-social-link" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <img className="footer-social-img" src="https://cdn.simpleicons.org/youtube/454039" alt="" width="22" height="22" loading="lazy" />
                  </a>
                </li>
              </ul>
            </section>
            <section className="site-footer-col site-footer-right">
              <strong className="site-footer-brand">Exeter Informatics Tournament</strong>
              <span>Exeter Computing Club · Phillips Exeter Academy</span>
            </section>
          </div>
          <p className="site-footer-copy">
            &copy; 2026 Exeter Computing Club · Phillips Exeter Academy. Student-organized contest.
          </p>
        </div>
      </footer>
    </div>
  )
}
