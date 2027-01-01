import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './HamburgerMenu.module.css';

function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.hamburgerMenu}>
      <button type="button" className={styles.hamburgerIcon} onClick={toggleMenu} aria-label="Menu" aria-expanded={isOpen}>
        <span className={isOpen ? `${styles.bar} ${styles.bar1}` : styles.bar}></span>
        <span className={isOpen ? `${styles.bar} ${styles.bar2}` : styles.bar}></span>
        <span className={isOpen ? `${styles.bar} ${styles.bar3}` : styles.bar}></span>
      </button>
      <ul className={isOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu}>
        <li className={styles.closeIcon}>
          <button type="button" onClick={toggleMenu} aria-label="Close menu">X</button>
        </li>
        <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
        <li><Link to="/about" onClick={toggleMenu}>About Me</Link></li>
        <li><Link to="/projects" onClick={toggleMenu}>Projects</Link></li>
        <li><Link to="/resume" onClick={toggleMenu}>Resume</Link></li>
        <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
      </ul>
    </div>
  );
}

export default HamburgerMenu;
