import React from 'react';
import clsx from 'clsx';
// import {useWindowSize} from '@docusaurus/theme-common'; // Removed
// import {useDoc} from '@docusaurus/theme-common/internal'; // Removed
import DocItemMetadata from '@theme/DocItem/Metadata';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocItemContent from '@theme/DocItem/Content';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import LanguageToggle from '@site/src/components/LanguageToggle';
import PersonalizeButton from '@site/src/components/Personalization/PersonalizeButton';
import AskAIProvider from '@site/src/components/AskAIProvider';
import type {Props} from '@theme/DocItem/Layout';

function DocItemLayout(props: Props): JSX.Element {
  const {children} = props;

  return (
    <div className="row">
      <DocItemMetadata />
      <div className={clsx('col col--12')}>
        <DocVersionBanner />
        <div>
          <article>
            <>
              <DocVersionBadge />
              <div className={'docLanguageToggle'} style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
                <LanguageToggle />
                <PersonalizeButton />
              </div>
              <AskAIProvider>
                <DocItemContent>{children}</DocItemContent>
              </AskAIProvider>
              <DocItemFooter />
            </>
          </article>
          <DocItemPaginator />
        </div>
      </div>
    </div>
  );
}

export default DocItemLayout;
