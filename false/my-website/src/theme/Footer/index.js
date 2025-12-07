import React from 'react';
import Footer from '@theme-original/Footer';

export default function FooterWrapper(props) {
  return (
    <>
      <Footer {...props} />
      <div
        style={{
          textAlign: 'center',
          padding: '10px',
          fontSize: '0.85em',
          backgroundColor: 'var(--ifm-footer-background-color)',
          color: 'var(--ifm-footer-color)',
        }}>
        <p>
          Additional resources from <a href="https://www.panaversity.com">Panaversity</a>
        </p>
        <p>
          Licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
      </div>
    </>
  );
}