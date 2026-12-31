import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Resume.module.css';
import { Helmet } from 'react-helmet';

const RESUME_URL = '/Faraz_Khan_-_Software_Engineer.pdf';

function Resume() {
  const resumeRef = useRef(null);
  const resumeVisible = useIntersectionObserver(resumeRef, { threshold: 0.1 });

  return (
    <div className={`${styles.resume} ${resumeVisible ? styles.fadeIn : ''}`} ref={resumeRef}>
      <Helmet>
        <title>Faraz Khan | Resume</title>
      </Helmet>
      <h2>Resume</h2>
      <p>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Open the resume</a>
        {' or '}
        <a href={RESUME_URL} download>download the PDF</a>
      </p>
      <div className={styles.pdfViewer}>
        <object data={RESUME_URL} type="application/pdf" aria-label="Faraz Khan's resume" className={styles.pdf}>
          <p>Your browser can't show PDFs here. Use the links above instead.</p>
        </object>
      </div>
    </div>
  );
}

export default Resume;
