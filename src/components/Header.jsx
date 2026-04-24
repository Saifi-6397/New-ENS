import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isShrunk, setIsShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isShrunk ? 'header-shrunk' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <div className="logo-container">
          <div className="logo-circle">
            <span className="logo-text">ens</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="nav-container">
          <ul className="nav-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#work">Our Work</a></li>
            <li><a href="#investors">Investor Relations</a></li>
            <li><a href="#media">Media</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="cta-container">
          <button className="cta-button">Book a Consultation</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
