import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Contact.module.css';
import { Helmet } from 'react-helmet';
function Contact() {
  const contactRef = useRef(null);
  const contactVisible = useIntersectionObserver(contactRef, { threshold: 0.1 });
  const [status, setStatus] = useState('');

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.target;

    // Hidden field that people never see. Bots fill it in, so drop those quietly.
    if (form.elements.website.value) {
      setStatus('SUCCESS');
      return;
    }

    setStatus('SENDING');
    try {
      await emailjs.sendForm(
        import.meta.env.REACT_APP_EMAILJS_SERVICE_ID,
        import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: import.meta.env.REACT_APP_EMAILJS_USER_ID,
          blockHeadless: true,
          limitRate: { id: 'contact', throttle: 30000 },
        }
      );
      setStatus('SUCCESS');
      form.reset();
    } catch {
      setStatus('FAILED');
    }
  };

  return (
    <div className={`${styles.contact} ${contactVisible ? styles.fadeIn : ''}`} ref={contactRef}>
      <Helmet>
        <title>Faraz Khan | Contact</title>
      </Helmet>
      <h2>Contact Me</h2>
      {status === 'SUCCESS' && <p className={styles.success} role="status">Your message has been sent successfully!</p>}
      {status === 'FAILED' && <p className={styles.error} role="alert">Failed to send your message. Please wait a minute and try again.</p>}
      <form className={styles.contactForm} onSubmit={sendEmail}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" autoComplete="name" maxLength={100} required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="subject">Subject:</label>
          <input type="text" id="subject" name="subject" maxLength={150} required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" rows="5" maxLength={5000} required></textarea>
        </div>
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor="website">Leave this empty:</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <p className={styles.notice}>
          Your message is delivered through EmailJS. See the <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <button type="submit" className={styles.submitButton} disabled={status === 'SENDING'}>
          {status === 'SENDING' ? 'Sending…' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default Contact;
