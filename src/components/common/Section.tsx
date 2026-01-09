import React from 'react';

const Section: React.FC<{ title?: string; children?: React.ReactNode }> = ({ title, children }) => (
  <section className="section">
    {title && <h3>{title}</h3>}
    <div>{children}</div>
  </section>
);

export default Section;
