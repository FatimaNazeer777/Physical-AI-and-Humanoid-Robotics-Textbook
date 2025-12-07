import React, { JSX } from 'react';
import Navbar from '@theme-original/Navbar';
import type NavbarType from '@theme/Navbar';
import type {WrapperProps} from '@docusaurus/types';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePersonalization } from '@site/src/components/Personalization/PersonalizationProvider'; // Import usePersonalization
import NavbarAuth from '@site/src/components/NavbarAuth';

type Props = WrapperProps<typeof NavbarType>;

export default function NavbarWrapper(props: Props): JSX.Element {
  const { i18n: { currentLocale = 'en' } } = useDocusaurusContext();
  const { preferences } = usePersonalization();

  return (
    <>
      <div style={{ position: 'relative' }}>
        <Navbar {...props} />
        <div style={{
          position: 'absolute',
          right: '160px', // Increased from 110px to provide space for the GitHub link which typically takes about 100-120px
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <NavbarAuth />
        </div>
      </div>
      {currentLocale === 'ur' && (
        <img
          src="/engineering-humanoid-robotics/img/pakistan-flag.svg"
          alt="Pakistan Flag"
          style={{
            position: 'absolute',
            right: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            height: '24px',
            verticalAlign: 'middle',
            zIndex: 1001
          }}
        />
      )}
    </>
  );
}