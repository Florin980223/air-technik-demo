function Sidebar({ items, activeId, onSelect, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Închide meniul de navigare"
          onClick={onClose}
        />
      )}
      <aside id="primary-sidebar" className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <nav aria-label="Navigare principală">
          <ul className="sidebar__nav-list">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`sidebar__nav-button ${
                      isActive ? 'sidebar__nav-button--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => onSelect(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
