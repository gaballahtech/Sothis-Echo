import { useState } from 'react';
import {
  Alignment,
  Button,
  Drawer,
  Navbar as BpNavbar,
  NavbarGroup,
  Position,
} from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../utils/useActiveSection';
import { NAV_ITEMS } from '../data/navigation';
import { NavigationMenu } from './NavigationMenu';

export default function Navbar() {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const { isDark, toggle: toggleTheme, isCvd, togglePalette } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_ITEMS.map((item) => item.id));

  return (
    <>
      <BpNavbar className="app-navbar" aria-label={t('navbar.brand')}>
        <NavbarGroup align={Alignment.START} className="navbar-start">
          <Button
            className="mobile-only"
            variant="minimal"
            icon="menu"
            aria-label={t('navbar.menu')}
            onClick={() => setMenuOpen(true)}
          />
          <a
            href="#home"
            className="brand-link"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <img className="brand-logo" src="/logo.webp" alt={t('navbar.brand')} />
          </a>
        </NavbarGroup>

        <NavbarGroup align={Alignment.END} className="navbar-end">
          <Button
            className="palette-toggle"
            variant="outlined"
            small
            icon="eye-open"
            active={isCvd}
            text={isCvd ? t('navbar.cvdOn') : t('navbar.cvd')}
            onClick={togglePalette}
            title={t('navbar.cvd')}
            aria-label={t('navbar.cvd')}
            data-testid="palette-toggle"
          />
          {/* An arrow rather than an icon-only square: it points the way the
              switch goes (forward to night, back to day) and mirrors in RTL. */}
          <Button
            className="theme-toggle"
            variant="outlined"
            small
            icon={isDark ? (language === 'ar' ? 'arrow-right' : 'arrow-left') : language === 'ar' ? 'arrow-left' : 'arrow-right'}
            text={isDark ? t('navbar.day') : t('navbar.night')}
            onClick={toggleTheme}
            title={isDark ? t('navbar.toLight') : t('navbar.toDark')}
            aria-label={isDark ? t('navbar.toLight') : t('navbar.toDark')}
            data-testid="theme-toggle"
          />
          <Button
            className="language-toggle"
            variant="outlined"
            small
            onClick={toggleLanguage}
            aria-label={t('navbar.switchLanguage')}
            text={language === 'en' ? 'العربية' : 'English'}
          />
        </NavbarGroup>
      </BpNavbar>

      <Drawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        title={t('navbar.brand')}
        position={language === 'ar' ? Position.RIGHT : Position.LEFT}
        size={300}
        className="app-drawer"
      >
        <div className="app-drawer-body">
          <NavigationMenu activeId={active} onNavigate={() => setMenuOpen(false)} />
        </div>
      </Drawer>
    </>
  );
}
