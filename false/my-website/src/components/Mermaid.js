import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: true,
  securityLevel: 'loose',
  theme: 'default',
});

const Mermaid = ({ chart }) => {
  const mermaidRef = useRef(null);

  useEffect(() => {
    if (mermaidRef.current) {
      mermaid.render('mermaid-chart', chart).then(({ svg }) => {
        mermaidRef.current.innerHTML = svg;
      });
    }
  }, [chart]);

  return <div ref={mermaidRef} />;
};

export default Mermaid;