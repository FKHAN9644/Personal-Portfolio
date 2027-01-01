import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} Faraz Khan. All rights reserved.</span>
      <span className={styles.links}>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms &amp; Disclaimers</Link>
      </span>
    </footer>
  );
}

export default Footer;
