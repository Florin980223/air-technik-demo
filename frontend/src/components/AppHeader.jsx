function AppHeader({ isNavOpen, onToggleNav }) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__title">AIR TECHNIK</span>
        <span className="app-header__subtitle">Digital Operations</span>
      </div>
      <button
        type="button"
        className="app-header__menu-toggle"
        aria-expanded={isNavOpen}
        aria-controls="primary-sidebar"
        aria-label={
          isNavOpen ? 'Închide meniul de navigare' : 'Deschide meniul de navigare'
        }
        onClick={onToggleNav}
      >
        <span className="app-header__menu-icon" aria-hidden="true" />
        <span className="app-header__menu-icon" aria-hidden="true" />
        <span className="app-header__menu-icon" aria-hidden="true" />
      </button>
    </header>
  );
}

export default AppHeader;
