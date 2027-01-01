import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styles from './Legal.module.css';

function Privacy() {
  return (
    <main className={styles.legal}>
      <Helmet>
        <title>Faraz Khan | Privacy Policy</title>
      </Helmet>
      <h1>Privacy Policy</h1>
      <p>Effective December 31, 2026</p>
      <p>
        This is the personal portfolio of Faraz Khan, at farazkhan.co. This policy explains what
        information the site handles and why. I don't sell your information, show ads or run
        analytics on this site.
      </p>

      <h2>What you send me</h2>
      <p>
        If you use the <Link to="/contact">contact form</Link>, I receive the name, email address,
        subject and message you enter. I use them to read your message and reply. Please don't send
        sensitive information such as passwords, ID numbers, or financial or health details.
      </p>

      <h2>Services that help run the site</h2>
      <p>
        Your browser connects to these services when you use the site. Like any web server, each one
        receives your IP address and basic browser details, and handles them under its own policy.
      </p>
      <ul>
        <li>
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub</a>{' '}
          hosts the site and supplies the repository list on the Projects page.
        </li>
        <li>
          <a href="https://www.adobe.com/privacy/policies/adobe-fonts.html" target="_blank" rel="noopener noreferrer">Adobe Fonts</a>{' '}
          supplies the fonts.
        </li>
        <li>
          <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">EmailJS</a>{' '}
          delivers contact form messages to my email, and may keep a copy for a limited time.
        </li>
      </ul>
      <p>
        These services may process information in the United States and other countries. I don't
        otherwise share what you send me, unless the law requires it.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        This site doesn't set cookies or track you across other websites, so it works the same
        whether or not your browser sends a Do Not Track or Global Privacy Control signal. When you
        send a message, the form saves the time in your browser's local storage to prevent repeat
        submissions. You can clear it in your browser settings.
      </p>

      <h2>Keeping and deleting messages</h2>
      <p>
        I keep messages as long as I need them for our correspondence. To see, correct or delete
        what you sent me, ask through the <Link to="/contact">contact form</Link> using the same
        email address. I may need to confirm that the request came from you.
      </p>

      <h2>Children</h2>
      <p>
        This site isn't directed to children under 13, and I don't knowingly collect their
        information. If you believe a child has sent me information, tell me and I'll delete it.
      </p>

      <h2>Security</h2>
      <p>
        The site is served over an encrypted connection. No method of sending or storing
        information is completely secure, so I can't guarantee it.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, I'll post the new version here with a new effective date.</p>
    </main>
  );
}

export default Privacy;
