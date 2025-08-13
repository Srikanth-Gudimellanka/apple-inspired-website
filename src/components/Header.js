import React from 'react';

const Header = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'urlshortener', label: 'URL Shortener' },
    { id: 'weather', label: 'Weather' },
    { id: 'movies', label: 'Movies' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="header">
      <nav className="nav">
        <button 
          className="logo glossy-logo" 
          onClick={() => setActiveSection('home')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <span className="logo-text">Srikanth</span>
        </button>
        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.id}>
              <span
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
