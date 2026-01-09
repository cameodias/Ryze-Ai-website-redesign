import React from 'react';

const Card: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`card ${className ?? ''}`.trim()}>{children}</div>
);

export default Card;
