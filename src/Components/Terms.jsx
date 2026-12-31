import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styles from './Legal.module.css';

function Terms() {
  return (
    <main className={styles.legal}>
      <Helmet>
        <title>Faraz Khan | Terms &amp; Disclaimers</title>
      </Helmet>
      <h1>Terms &amp; Disclaimers</h1>
      <p>Effective December 31, 2026</p>
      <p>These terms apply to your use of farazkhan.co, the personal portfolio of Faraz Khan.</p>

      <h2>Personal site</h2>
      <p>
        Everything here is my own and doesn't represent any current or former employer, client or
        school. The site is for general information. It isn't professional advice or an offer to
        provide services.
      </p>

      <h2>Copyright</h2>
      <p>
        Unless noted otherwise, the text, design, code and images on this site are © Faraz Khan. You
        may view the site, link to it, and save or print my resume to consider me for a role. Please
        ask before copying or reusing anything else. Open-source software used here stays under
        its own licenses, listed in the{' '}
        <a href="/third-party-licenses.txt">third-party notices</a>.
      </p>

      <h2>Trademarks</h2>
      <p>
        Company, school and product names and logos belong to their owners. They appear here only to
        identify them, such as to link to my profiles or describe my education and work. None of
        those owners sponsors or endorses this site.
      </p>

      <h2>Links</h2>
      <p>
        This site links to other websites that I don't control. I'm not responsible for their
        content or practices.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided "as is" and "as available", without warranties of any kind, express or
        implied. I try to keep it accurate, but it may contain errors, be out of date or be
        unavailable.
      </p>

      <h2>Limit of liability</h2>
      <p>
        To the fullest extent the law allows, I'm not liable for any indirect, incidental or
        consequential damages arising from your use of this site. Nothing here limits liability
        that can't be limited by law.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don't try to disrupt the site, get around its security, or use the contact form for spam or
        unlawful messages.
      </p>

      <h2>Copyright or accessibility concerns</h2>
      <p>
        If you think something here infringes your rights, or if any part of the site is hard to use
        with assistive technology, tell me through the <Link to="/contact">contact form</Link> with
        the page and the details, and I'll look into it.
      </p>

      <h2>Governing law and changes</h2>
      <p>
        Ohio law governs these terms, without regard to its conflict-of-law rules. I may update
        them by posting a new version here with a new effective date.
      </p>
    </main>
  );
}

export default Terms;
